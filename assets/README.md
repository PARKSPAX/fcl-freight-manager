# assets — 로고 · 직인 이미지

발급 문서에 들어갈 팍스솔루션 로고와 직인 이미지를 이 폴더에 넣습니다.

| 파일명 | 용도 | 권장 |
|--------|------|------|
| `logo.png` | 전 서식 상단 레터헤드 로고 | 배경 투명 PNG |
| `seal.png` | 서명란·날인란 직인/인감 | 배경 투명 원형 PNG |

## 넣는 방법 2가지

**A. GitHub 웹에서 직접 업로드 (가장 간단)**
1. GitHub에서 이 `assets/` 폴더 열기
2. **Add file → Upload files**
3. 로고/직인 이미지를 끌어다 놓고 파일명을 `logo.png`, `seal.png` 로
4. **Commit changes**

**B. 로컬에서 복사 후 커밋**
```
cp 내로고.png assets/logo.png
cp 내직인.png assets/seal.png
git add assets && git commit -m "로고·직인 추가" && git push
```

## 자동 인식

렌더러는 확장자에 관계없이 `assets/logo.*`, `assets/seal.*` 를 자동으로 찾습니다
(`.png .jpg .jpeg .svg .gif` 순). 즉 `logo.jpg`로 올려도 인식됩니다.
파일이 없으면 회사명 텍스트와 점선 날인란으로 대체 출력됩니다.

경로를 명시적으로 바꾸려면 `config/company.json`의 `logoPath` / `sealPath`를 수정하세요.
