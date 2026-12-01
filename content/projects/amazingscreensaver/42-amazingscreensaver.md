# Amazing Screensaver

```json
{
  "period": "원본 미기재",
  "stack": ["CPP", "Win32 API", "Windows"],
  "images": [
    {"file": "image54.png", "width": 286, "height": 193}
  ]
}
```

## 개발 목적

Windows의 절전과 화면 잠금을 방지하는 Win32 프로그램

## PPTX 기록

- 사용자 입력이 없는 동안 설정한 주기에 따라 마우스를 이동하도록 구현했습니다.
- 고정 이동과 무작위 이동을 지원하고, 사용자가 마우스를 움직이면 대기 시간을 초기화합니다.
- SetThreadExecutionState로 시스템과 화면의 절전 진입을 방지합니다.
- 트레이 메뉴에서 동작과 설정을 제어하고, Num Lock으로 일시 정지할 수 있도록 구현했습니다.
- 정상적인 Windows 종료 후 다음 로그인 시 이전 실행 설정을 복원하도록 구현했습니다.
