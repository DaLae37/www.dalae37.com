# tqqq.dalae37.com

```json
{
  "period": "원본 미기재",
  "stack": ["Next.js", "TypeScript", "TradingView", "Zod", "Docker"],
  "images": [
    {"file": "image58.png", "width": 2880, "height": 2000}
  ]
}
```

## 개발 목적

TQQQ 자동매매 엔진의 운영 상태와 거래 내역을 조회하는 대시보드

## PPTX 기록

- 자동매매 엔진의 읽기 전용 API를 통해 전략 상태와 보유 자산, 주문 및 체결 내역을 조회합니다.
- QQQ SMA200 기반의 전략 신호와 TQQQ·SPYM의 주문 및 실제 체결 상태를 구분해 표시합니다.
- 거래 이력의 필터와 페이지네이션, 주문별 이벤트 조회를 구현했습니다.
- TradingView 공식 위젯으로 시세 차트를 표시하고, 엔진의 판단 정보는 별도 패널로 제공합니다.
- 인증 토큰은 서버에서만 사용하고, API 응답 검증과 시간 제한을 적용해 조회 실패 및 미제공 값을 구분합니다.
