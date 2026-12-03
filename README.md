<div align="center">

<img src="design/icon-1024.png" width="112" alt="">

# Decko (덱코)

**AI 에이전트와 함께 만드는 발표 자료**

[내려받기](https://github.com/a7garden/decko/releases/latest) &nbsp;·&nbsp; [사용 설명서](docs/guide.md) &nbsp;·&nbsp; [바뀐 것](CHANGELOG.md)

<br>

<img src="docs/assets/app.png" width="100%" alt="Decko 편집 화면. 왼쪽에 슬라이드 목록과 검토 진행 띠, 가운데에 차트 슬라이드, 오른쪽에 에이전트와 나눈 대화가 있다">

</div>

<br>

Decko(덱코)는 발표 자료를 AI 에이전트와 함께 만드는 Windows 데스크톱 앱이다. 주제나 자료를 건네면 에이전트가 슬라이드를 쓰고, 사람은 그 위에서 PowerPoint 처럼 직접 고치거나 고칠 곳을 짚어 다시 맡긴다.

슬라이드는 웹 페이지로 만들어진다. 그래서 차트와 움직이는 장면, 3D 까지 한 덱에 담을 수 있다. 다 만든 덱은 PowerPoint 에서 편집할 수 있는 PPTX, PDF, 브라우저로 여는 HTML 가운데 필요한 형식으로 낸다.

이 문서의 화면은 모두 실제 앱에서 녹화했다. 기다리는 시간만 빠르게 돌렸다.

## 한 줄로 시작한다

<img src="docs/assets/make.gif" width="100%" alt="처음 화면에 주제를 쓰고 Enter 를 누르면 에이전트가 표지부터 차트 · 표 슬라이드까지 일곱 장을 만든다">

「도시 숲 1000곳 조성 계획 보고, 7장. 열섬 완화 효과 차트와 구별 추진 일정 표를 넣어 줘」 한 줄로 시작해 2분 17초 만에 나온 덱이다.
주제 대신 가진 자료(PDF · Word · Excel · PowerPoint · 한글 문서 · 그림)를 넣어도 되고, 회사 템플릿 PPTX 를 넣으면 그 레이아웃 위에서 만든다.

## 짚어서 고친다

<img src="docs/assets/pin.gif" width="100%" alt="슬라이드의 나무 그림을 펜으로 동그라미 치고 의견을 적자 에이전트가 그 자리만 작은 숲 그림으로 바꾼다">

고칠 곳을 펜으로 동그라미 치거나 핀을 꽂고 한마디 적으면, 에이전트가 그 자리만 고친다. 고친 뒤에는 슬라이드를 직접 그려 보고, 글이 넘치거나 겹친 곳이 생기면 같은 요청 안에서 한 번 더 고친다.
글자는 눌러서 바로 고치고 요소는 끌어 옮긴다. 리본, 슬라이드 마스터, 표와 차트, 슬라이드 쇼와 발표자 보기까지 PowerPoint 와 같은 방식이다.

## 정지 화면으로는 안 되는 장면을 넣는다

<div align="center">
<img src="docs/assets/live.gif" width="80%" alt="회색 도시 블록 위로 나무가 하나씩 자라며 숲이 1000곳까지 늘어나는 3D 장면이 천천히 돈다">
</div>

<br>

「회색 도시 블록 위에 나무가 하나씩 자라나며 숲 지도가 초록으로 채워지고, 조성 수가 0에서 1000곳까지 올라가게」라고 요청해 넣은 슬라이드다.
움직이는 그래프, 돌려 보는 3D 모델, 직접 만져 보는 시뮬레이션이 편집 화면과 슬라이드 쇼에서 그대로 돈다.

## PowerPoint 에서 그대로 편집한다

<img src="docs/assets/pptx.png" width="100%" alt="왼쪽은 Decko 에서 만든 차트 슬라이드, 오른쪽은 내보낸 PPTX 를 PowerPoint 가 그린 모습. 오른쪽의 점선 29개가 각각 따로 편집되는 글상자와 도형이다">

PPTX 로 내면 글상자 · 도형 · 표 · 차트가 그림이 아니라 PowerPoint 에서 편집할 수 있는 개체로 나간다. 똑같이 옮길 수 없는 효과만 그림으로 바뀌고, 무엇이 바뀌는지 내보내기 전에 알려 준다.

<img src="docs/assets/export.svg" width="100%" alt="덱 하나를 PowerPoint(.pptx), PDF(.pdf), HTML(.html) 세 형식으로 낸다">

움직임까지 보내려면 HTML 파일 하나로 낸다. 받는 사람은 브라우저로 열고, 휴대폰에서는 슬라이드를 세로로 이어 읽는다.

## 팀과 함께 검토한다

<img src="docs/assets/review.png" width="100%" alt="슬라이드 목록 위의 검토 진행 띠에 확정 2/8, 검토 요청 2 가 보이고, 공유 창에서 초대 방식을 고른다">

초대 링크 하나로 팀원이 같은 덱을 실시간으로 보고 고친다. 따로 둘 서버도 계정도 필요 없다.
사람마다 편집, 담당 슬라이드만, 의견만, 보기만 가운데 권한을 주고, 슬라이드마다 작성 중 · 검토 요청 · 확정 상태를 단다. 확정한 슬라이드는 직접 짚어 요청하지 않는 한 에이전트가 고치지 않는다. 발표 중에는 청중 투표를 받을 수 있다.

## 모든 변경이 남는다

<div align="center">
<img src="docs/assets/compare.gif" width="80%" alt="비교 막대를 좌우로 끌면 처음 만든 빨간 막대 차트와 지금의 초록 막대 차트가 겹쳐 보인다">
</div>

<br>

고칠 때마다 기록이 쌓여 언제든 지난 모습과 끌어 가며 비교하고, 슬라이드 하나만 골라 되돌린다. 확정한 지점은 버전으로 남기고, 다른 방향은 브랜치로 따로 시도한 뒤 합친다.

## 그 밖에

- **쓰는 에이전트를 고른다.** 앱 안 대화는 Claude Code 를 기본으로 쓰고 Codex CLI 나 Gemini CLI 로 바꿀 수 있다. 터미널에서 일하는 에이전트도 Decko 스킬로 덱을 만들고 고치며, 앱은 그 결과를 바로 보여 준다.
- **없는 기능은 만들어 붙인다.** 바라는 기능을 적으면 에이전트가 추가 기능을 만들어 리본에 단추로 단다. 추가 기능은 허락한 권한 안에서만 동작한다.
- **반복되는 부품은 컴포넌트로.** 여러 슬라이드에 같은 머리말 · 카드가 있으면 컴포넌트로 묶어 원본 한 곳에서 고친다.

## 시작하기

1. [최신 릴리즈](https://github.com/a7garden/decko/releases/latest)에서 `Decko_<버전>_x64-setup.exe` 를 받아 설치한다.
2. 처음 화면에 만들 내용을 한 줄로 쓰거나 자료 파일을 끌어 놓는다. 가진 PPTX 를 끌어 놓으면 같은 모양으로 가져와 이어서 편집한다.
3. 다 되면 「내보내기」(<kbd>Ctrl</kbd>+<kbd>E</kbd>)에서 형식을 고른다.

새 버전은 쉬는 틈에 저절로 설치된다. 「설정 › 업데이트」에서 끌 수 있다.

**필요한 것**

| | |
| - | - |
| Windows 10 · 11 (64비트) | |
| [Claude Code](https://claude.com/claude-code) | 이 PC 에 로그인해 둔 구독이나 API 키를 그대로 쓴다. [Codex CLI](https://developers.openai.com/codex/cli) · [Gemini CLI](https://github.com/google-gemini/gemini-cli) 로 바꿔 쓸 수도 있다 |
| [Git](https://git-scm.com) | 변경 기록을 남기는 데 쓴다 |
| PowerPoint | 없어도 된다. 있으면 가져온 PPTX 와 내보낸 결과를 PowerPoint 로 그려 비교한다 |

> [!NOTE]
> Decko 의 옛 이름은 ClaudePPT 다. ClaudePPT 가 깔린 PC 는 다음 업데이트에서 Decko 로 바뀌고, 덱과 설정은 그대로 옮겨진다. 함께 쓰는 덱은 팀원 모두 Decko 로 올려야 서로 이어진다.

## 자주 묻는 것

**PowerPoint 가 없어도 되나요?**
된다. 만들기 · 편집 · 내보내기 모두 PowerPoint 없이 된다.

**덱은 어디에 저장되나요?**
내 PC 의 문서 폴더에 저장된다. 에이전트에게 보내는 요청은 쓰는 에이전트의 서비스(Claude Code 라면 Anthropic)로 간다. 팀 공유는 내 PC 가 직접 내주며, 앱끼리는 종단 간 암호화로 잇는다.

**내 Claude 설정(CLAUDE.md · 스킬 · MCP)이 섞이나요?**
기본은 섞이지 않는다. 앱 안 에이전트는 내 다른 설정을 읽지 않고 셸 명령도 쓰지 않는다. 웹 검색은 켰을 때만 한다. 「설정 › 에이전트 › 격리」에서 내 설정을 쓰도록 바꿀 수 있다.

## 문서

- [사용 설명서](docs/guide.md): 화면별 기능, 템플릿, 점검, 페이지 설정
- [변경 · 버전 · 브랜치](docs/history.md)
- [PPTX 내보내기 · 가져오기](docs/pptx.md)
- [라이브 요소와 HTML 내보내기](docs/web.md)
- [공유 덱](docs/sharing.md)
- [터미널 에이전트와 함께 쓰기](docs/claude-code.md)
- [추가 기능 만들기](docs/extensions.md)

## 참여하기

고장 알림과 제안은 [이슈](https://github.com/a7garden/decko/issues)로 받는다. PR 안내는 [CONTRIBUTING.md](CONTRIBUTING.md), 개발 환경과 빌드는 [개발 문서](docs/development.md)에 있다. 보안 문제는 공개 이슈 대신 [SECURITY.md](SECURITY.md) 의 비공개 보고로 알린다.

[MIT 라이선스](LICENSE)로 배포한다.
