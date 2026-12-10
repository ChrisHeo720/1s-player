# 1.s — 1초 플레이어

2021~2025년 연간 TOP 100(총 500곡)을 1초, 2초, 하이라이트로 듣는 웹 플레이어입니다.

## 기능
- 베스트: 연도별 댄스곡 15곡 추천 선곡 (연령대 구분은 통계가 아닌 추천)
- 연도별·전체 랜덤 플레이, 자동 다음 곡, 정지
- 1초 / 2초 / 하이라이트(30초 미리듣기) 재생
- 제목·가수·초성 검색

## 배포 (GitHub Pages)
1. 저장소에 `index.html`과 `README.md`를 올립니다.
2. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)` → Save
3. 잠시 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 열립니다.

별도의 빌드나 API 키는 필요하지 않습니다.

## 음원 주소 갱신
아이폰에서는 iTunes 검색이 동작하지 않아 `previews.json`에 미리듣기 주소를 저장해 둡니다.
Actions → **collect previews** → Run workflow 로 다시 수집할 수 있습니다 (약 1시간).

## 데이터와 음원
- 순위: 써클차트 연간 디지털 차트 (2026-12-10 확인)
- 음원: iTunes Search API의 미리듣기. 음원 파일은 저장소에 포함되어 있지 않습니다.
- Provided courtesy of iTunes

## 주의
- Apple은 미리듣기를 스토어 콘텐츠 홍보 목적으로만 쓰도록 정하고 있습니다. 공개·상업적 운영 전에 [이용 조건](https://performance-partners.apple.com/search-api)을 확인하세요.
- 일부 곡은 검색이 되지 않을 수 있고, 짧은 시간에 많이 요청하면 일시적으로 제한될 수 있습니다.
- 이 프로젝트는 Apple, 써클차트와 제휴 관계가 없습니다.
