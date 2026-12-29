# 웹사이트 ECS 배포

`ECS_DEPLOY_ENABLED`가 `true`인 상태에서 `main`에 Push하거나 GitHub Actions에서 `main`을 수동 실행하면 GHCR 이미지 검증 후 ECS 서비스를 업데이트합니다. `v*.*.*` 태그는 이미지 게시까지 진행하고 PR은 기존 검증만 수행합니다.

배포 Job은 AWS 인증 전에 `main` 브랜치의 최신 커밋과 배포 대상 커밋(`GITHUB_SHA`)을 비교합니다. 두 커밋이 다르면 해당 커밋의 ECS 배포를 건너뛰고 Actions 요약에 사유를 기록합니다.

## 마이그레이션 준비

1. 서울 리전의 ECS 클러스터와 CloudWatch 로그 그룹을 확인합니다. 처음 설정할 때는 [docs/deployment/ecs](ecs/)의 JSON 파일을 Git에서 제외한 `.github/ecs/local/`로 복사합니다. 복사한 파일에서 `REPLACE_ECS_CLUSTER`와 `REPLACE_LOG_GROUP`을 비롯한 `REPLACE_*` 값을 실제 설정으로 바꿉니다.
2. 아래 IAM 역할을 생성하고 [Task Definition](ecs/task-definition.json)을 등록합니다. `REPLACE_ECS_SERVICE`는 서비스 이름과 Task Definition 패밀리에 동일하게 사용합니다. `website` 컨테이너의 포트는 `3000`, 상태 확인 경로는 `/healthz`입니다. 상태 확인이 끝나면 `cloudflared`가 시작됩니다.
3. [서비스](ecs/service.json) 설정에 퍼블릭 서브넷과 웹사이트 보안 그룹을 지정하고 `REPLACE_ECS_CLUSTER`에 `REPLACE_ECS_SERVICE` 서비스를 생성합니다. 이미지 Pull, Cloudflare Tunnel 연결, 홈페이지의 팀 카드 출력을 확인합니다.
4. GitHub Actions Secrets를 설정합니다. ECS 전환 준비가 끝나면 Variables에 `ECS_DEPLOY_ENABLED`를 `true`로 등록합니다. 등록하지 않거나 `false`로 설정하면 GHCR 게시 후 ECS Job을 건너뜁니다.
5. 첫 배포 후 Actions 요약에서 커밋 태그, 적용된 Revision과 digest를 확인합니다. 도메인 트래픽 전환은 별도 작업입니다.

## IAM 역할

| 역할 이름 | 용도 | 신뢰 정책 | 권한 정책 |
| --- | --- | --- | --- |
| `REPLACE_TASK_ROLE_NAME` | Task Role, 팀 카드 Lambda 호출 | [ecs-trust.json](ecs/ecs-trust.json) | [task-permissions.json](ecs/task-permissions.json) |
| `REPLACE_EXECUTION_ROLE_NAME` | Task Execution Role, CloudWatch 로그 기록 및 Cloudflare Tunnel Token 조회 | [ecs-trust.json](ecs/ecs-trust.json) | [execution-permissions.json](ecs/execution-permissions.json) |
| `REPLACE_DEPLOY_ROLE_NAME` | GitHub Actions OIDC 배포 | [github-trust.json](ecs/github-trust.json) | [github-permissions.json](ecs/github-permissions.json) |

`REPLACE_TEAM_CARD_LAMBDA_ARN`에는 팀 카드 Lambda 함수 ARN을 입력합니다. `REPLACE_TUNNEL_SECRET_ARN`에는 Tunnel Token을 저장한 Secrets Manager의 Secret ARN을 권한 정책과 Task Definition에 동일하게 입력합니다.

## GitHub Actions Secrets 및 Variables

저장소의 **Settings → Secrets and variables → Actions → Secrets**에 아래 세 가지를 등록합니다.

| 이름 | 값 |
| --- | --- |
| `ECS_CLUSTER` | `REPLACE_ECS_CLUSTER` |
| `ECS_DEPLOY_ROLE_ARN` | `arn:aws:iam::REPLACE_ACCOUNT_ID:role/REPLACE_DEPLOY_ROLE_NAME` |
| `ECS_SERVICE` | `REPLACE_ECS_SERVICE` |

**Variables**에 `ECS_DEPLOY_ENABLED`를 등록합니다. `AWS_REGION`을 생략하면 서울 리전(`ap-northeast-2`)을 사용합니다.

## AWS 설정

- IAM에 GitHub OIDC 공급자 `https://token.actions.githubusercontent.com`를 등록합니다. 역할 신뢰 정책에서 `sts:AssumeRoleWithWebIdentity`를 허용하고 `aud`는 `sts.amazonaws.com`으로 지정합니다. `REPLACE_MAIN_OIDC_SUB`에는 소유자 ID와 저장소 ID를 포함한 [GitHub OIDC](https://docs.github.com/en/actions/reference/security/oidc) 형식으로 `repo:OWNER@OWNER_ID/REPOSITORY@REPOSITORY_ID:ref:refs/heads/main`을 입력합니다.
- 배포 역할에는 웹사이트 서비스의 `ecs:DescribeServices`, `ecs:UpdateService`, 태스크 정의의 `ecs:DescribeTaskDefinition`, `ecs:RegisterTaskDefinition`과 사용자 태그 복사용 `ecs:TagResource` 권한이 필요합니다. `iam:PassRole`은 기존 태스크 정의에서 사용하는 Task Role과 Execution Role로 제한하고 `iam:PassedToService`에 `ecs-tasks.amazonaws.com`을 지정합니다.
- Private GHCR 이미지를 사용하면 패키지 읽기 권한이 있는 계정의 GitHub 사용자명과 `read:packages` 범위 PAT(classic)를 AWS Secrets Manager에 `username`, `password`로 저장합니다. 최초 Task Definition부터 웹사이트 컨테이너의 `repositoryCredentials.credentialsParameter`에 Secret ARN을 설정합니다. Task Execution Role에 해당 Secret의 `secretsmanager:GetSecretValue`, 고객 관리형 KMS 키 사용 시 해당 키의 `kms:Decrypt`를 허용합니다.

## 배포 확인

배포 Job은 현재 서비스에 연결된 Revision에서 `website` 컨테이너의 이미지만 게시된 manifest digest로 교체합니다. 동일 digest 재실행 시 기존 배포를 확인합니다. 새 배포는 최대 30분간 확인하며 대상 배포가 PRIMARY와 COMPLETED 상태이고 실행 중인 Task 수가 목표와 일치해야 성공합니다. 롤백·교체·실패·시간 초과는 Workflow 실패로 처리합니다. 자동 롤백을 사용하려면 ECS 서비스의 Deployment Circuit Breaker와 rollback 옵션을 설정합니다.
