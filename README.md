# Crashing Sky Slash

떨어지는 건물을 향해 점프하고, 공중에서 연속 베기로 건물을 부수는 2D 웹게임입니다.

## 실행 방법

폴더 안의 `play.html`을 더블클릭하면 게임이 열립니다.

브라우저에서 바로 보이지 않으면 `index.html`을 열어도 됩니다. `index.html`은 자동으로 `play.html`로 이동합니다.

## 조작법

- `SPACE`: 점프
- `F`: 공중 연속 베기
- `R`: 게임 오버 후 재시작

## GitHub에 올리는 방법

1. GitHub에 로그인합니다.
2. 오른쪽 위 `+` 버튼을 누릅니다.
3. `New repository`를 누릅니다.
4. 저장소 이름을 정합니다. 예: `crashing-sky-slash`
5. 저장소를 만듭니다.
6. 이 폴더 안의 파일들을 GitHub 저장소에 업로드합니다.

반드시 같이 올라가야 하는 것:

- `index.html`
- `play.html`
- `public/assets` 폴더
- `public/vendor` 폴더

## Vercel에 배포하는 방법

1. Vercel에 로그인합니다.
2. `New Project`를 누릅니다.
3. GitHub 저장소를 선택합니다.
4. 설정은 기본값을 사용합니다.
5. `Deploy`를 누릅니다.

이 프로젝트는 별도 빌드가 필요 없는 정적 사이트입니다.

Vercel 설정에서 물어보면 이렇게 선택하세요.

- Framework Preset: `Other`
- Build Command: 비워두기
- Output Directory: 비워두기
- Root Directory: `index.html`이 있는 폴더

## 에셋 위치

- 캐릭터: `public/assets/player.png`
- 작은 건물: `public/assets/building-small.png`
- 중간 건물: `public/assets/building-medium.png`
- 큰 건물: `public/assets/building-large.png`
- 공격 이펙트: `public/assets/attack-effect.png`

## 주의

첨부 이미지가 다른 게임이나 작품에서 가져온 이미지라면, 공개 배포 전에 사용 권리를 확인해야 합니다.
