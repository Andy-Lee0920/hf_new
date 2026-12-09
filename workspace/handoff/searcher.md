# searcher 인계 노트

<!-- 이 파일은 searcher만 쓴다. 최신 항목을 위에 추가. 형식: workspace/handoff/README.md -->

## 2026-12-09 — NVIDIA 약속 · 유인 비교(11장) 항목 6개 추가(명세 전사, 미검증)
- 상태: 완료(전사) · 검증은 진행 전
- 바꾼 파일: content/facts.js(`/* NVIDIA 약속 · 유인 비교(11장) */` 블록, doj-date 바로 뒤)
- 받는 사람: planner, main
- 요청/전달: nv-pledge-date, nv-dc-q(value 89), nv-q-label, q-days(note 계산), hf-rev-hours-exact(note 계산·추정), hf-rev-hours(note 계산·추정). 모두 todo, url '', accessed null.
  - 나중에 검증할 것: (1) NVIDIA Q2 FY27 데이터센터 매출($890억)을 NVIDIA 실적 발표 원문으로 확인, (2) doj-date의 Reuters 2026.10.28 법무부 검토 보도를 원문으로 확인, (3) nv-pledge-date의 8-K·블로그 원문. nv-dc-q가 바뀌면 hf-rev-hours-exact/hf-rev-hours를 다시 계산한다.
- 확인 방법: `node -e "global.window=global;require('./content/facts.js');console.log(['nv-pledge-date','nv-dc-q','nv-q-label','q-days','hf-rev-hours-exact','hf-rev-hours'].every(k=>window.FACTS[k]))"` → true

## 2026-12-09 — hub-top-n 추가(todo, 계산·근사): `hub-top-pct` 바로 뒤, 출처 SO 재사용. 나중에 hub-models 실제 값으로 0.01% 계산을 다시 확인해야 한다.

## 2026-12-09 — 허브 비교(5장) 항목 12개 추가(명세 전사, 미검증)
- 상태: 완료(전사) · 검증은 진행 전
- 바꾼 파일: content/facts.js(`/* 허브 비교(5장) */` 블록, `/* 요금 · 중개 */` 바로 뒤)
- 받는 사람: planner, main
- 요청/전달: 발표자 명세를 그대로 옮긴 12개, 모두 `status: 'todo'`, url '', accessed null. 나중에 원문 검증이 필요하다.
  - HF: cmp-hf-rev(note 추정), cmp-hf-users, cmp-hf-per(note 계산·추정), cmp-hf-val — 모두 todo
  - GitHub: cmp-gh-rev(note 보도), cmp-gh-users, cmp-gh-per(note 계산), cmp-gh-val — 모두 todo
  - Docker: cmp-dk-rev(note ARR), cmp-dk-users(note 월간), cmp-dk-per(note 계산), cmp-dk-val — 모두 todo
  - cmp-hf-users는 기존 NVA 출처, cmp-hf-val은 기존 K8 출처를 재사용했다(명세와 동일).
  - 검증 시 볼 점: (1) cmp-hf-users '1,800만'과 기존 hub-users '1,800만+'가 같은 수치라 표기 차이('+' 유무) 정리 필요, (2) cmp-hf-rev 출처가 The Information인데 기존 rev-hf는 '회사 발표 · 보도 · Sacra 등'으로 출처가 다르다, (3) 1인당 값은 분자·분모의 정의(연 매출 vs ARR, 누적 가입자 vs 월간 사용자)와 시점이 회사마다 달라 직접 비교에 주의가 필요하다(5장 각주 후보).
- 확인 방법: `node -e "global.window=global;require('./content/facts.js');console.log(Object.keys(window.FACTS).filter(k=>k.startsWith('cmp-')).length)"` → 12
