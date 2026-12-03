<div align="center">

<img src="design/icon-1024.png" width="112" alt="">

# Decko (덱코)

**AI 에이전트와 함께 만드는 발표 자료**

[내려받기](https://github.com/a7garden/decko/releases/latest) &nbsp;·&nbsp; [사용 설명서](docs/guide.md) &nbsp;·&nbsp; [바뀐 것](CHANGELOG.md)

<br>

<img src="docs/assets/app.png" width="100%" alt="Decko 편집 화면. 왼쪽에 슬라이드 목록과 검토 진행 띠, 가운데에 차트 슬라이드, 오른쪽에 에이전트와 나눈 대화가 있다">

</div>

<br>

주제를 쓰면 AI 에이전트가 슬라이드를 만듭니다. 고칠 곳을 표시해 다시 맡기거나 직접 고치고, PPTX · PDF · HTML 로 내보냅니다.

## 주제 한 줄로 시작

<img src="docs/assets/make.gif" width="100%" alt="처음 화면에 주제를 쓰고 Enter 를 누르면 에이전트가 표지부터 차트 · 표 슬라이드까지 일곱 장을 만든다">

주제 한 줄로 만든 7장짜리 덱입니다. 실제로는 2분 17초 걸렸습니다.

## 짚어서 고치기

<img src="docs/assets/pin.gif" width="100%" alt="슬라이드의 나무 그림을 펜으로 동그라미 치고 의견을 적자 에이전트가 그 자리만 작은 숲 그림으로 바꾼다">

펜이나 핀으로 표시하고 의견을 적으면 그 부분만 고칩니다.

## 움직이는 장면

<div align="center">
<img src="docs/assets/live.gif" width="80%" alt="회색 도시 블록 위로 나무가 하나씩 자라며 숲이 1000곳까지 늘어나는 3D 장면이 천천히 돈다">
</div>

<br>

three.js 로 만든 3D 장면도 슬라이드에 넣을 수 있습니다.

## PowerPoint 호환

<img src="docs/assets/pptx.png" width="100%" alt="왼쪽은 Decko 에서 만든 차트 슬라이드, 오른쪽은 내보낸 PPTX 를 PowerPoint 가 그린 모습. 오른쪽의 점선 29개가 각각 따로 편집되는 글상자와 도형이다">

PPTX 의 글상자 · 도형 · 표는 PowerPoint 에서 그대로 편집됩니다.

<img src="docs/assets/export.svg" width="100%" alt="덱 하나를 PowerPoint(.pptx), PDF(.pdf), HTML(.html) 세 형식으로 낸다">

## 팀 검토

<img src="docs/assets/review.png" width="100%" alt="슬라이드 목록 위의 검토 진행 띠에 확정 2/8, 검토 요청 2 가 보이고, 공유 창에서 초대 방식을 고른다">

초대 링크로 팀원과 함께 편집하고, 슬라이드마다 검토 상태를 붙입니다.

## 변경 기록

<div align="center">
<img src="docs/assets/compare.gif" width="80%" alt="비교 막대를 좌우로 끌면 처음 만든 빨간 막대 차트와 지금의 초록 막대 차트가 겹쳐 보인다">
</div>

<br>

수정할 때마다 기록이 남고, 지난 상태와 비교해 되돌릴 수 있습니다.

## 시작하기

1. [최신 릴리즈](https://github.com/a7garden/decko/releases/latest)에서 `Decko_<버전>_x64-setup.exe` 를 받아 설치합니다.
2. 주제를 쓰거나 자료 파일을 끌어 놓습니다.
3. <kbd>Ctrl</kbd>+<kbd>E</kbd> 로 내보냅니다.

필요한 것: Windows 10 · 11, [Claude Code](https://claude.com/claude-code)([Codex CLI](https://developers.openai.com/codex/cli) · [Gemini CLI](https://github.com/google-gemini/gemini-cli) 도 가능), [Git](https://git-scm.com)

> [!NOTE]
> 예전 이름은 ClaudePPT 입니다. 업데이트하면 덱과 설정이 그대로 옮겨집니다.

## 문서

[사용 설명서](docs/guide.md) · [변경 기록](docs/history.md) · [PPTX](docs/pptx.md) · [라이브 요소 · HTML](docs/web.md) · [공유](docs/sharing.md) · [터미널 에이전트](docs/claude-code.md) · [추가 기능](docs/extensions.md)

## 참여하기

버그와 제안은 [이슈](https://github.com/a7garden/decko/issues)로, PR 은 [CONTRIBUTING.md](CONTRIBUTING.md) 를 참고해 주세요. 보안 문제는 [SECURITY.md](SECURITY.md) 로 알려 주세요. [MIT 라이선스](LICENSE)
