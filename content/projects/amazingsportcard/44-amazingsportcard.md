# Amazing SportCard

```json
{
  "period": "원본 미기재",
  "stack": ["JavaScript", "Node.js", "AWS Lambda", "HTML/CSS"],
  "images": [
    {"file": "image56.png", "width": 500, "height": 302},
    {"file": "image57.png", "width": 500, "height": 302}
  ]
}
```

## 개발 목적

개인 홈페이지에서 사용하는 구단 순위 및 경기 일정 카드

## PPTX 기록

- AWS Lambda에서 구단 API를 조회하고, 홈페이지에 삽입할 HTML 카드를 생성합니다.
- 삼성 라이온즈와 FC서울의 현재 순위, 다음 경기 일정, 상대 팀과 홈·원정 정보를 표시합니다.
- 공통 카드 구조에 구단별 색상과 엠블럼을 적용하고, team 매개변수로 구단을 선택합니다.
- API 응답에 포함된 텍스트를 이스케이프하고, 조회 실패와 경기 일정이 없는 상태를 구분합니다.
- 5초 요청 제한과 응답 캐시를 적용하고, www.dalae37.com의 홈 화면에 연동했습니다.
