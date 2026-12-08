/* 사실 레지스트리. 소유: searcher. 화면의 모든 수치·날짜·인용은 여기서만 가져온다({{id}}).
   항목: claim, display(화면 표기), value?(차트 길이용 숫자), asOf, source{publisher,title,url,date}, accessed, status(todo|verified|estimate), note?

   2026-12-08: 아래 항목은 모두 발표자가 준 문구(장별 명세)를 그대로 옮긴 것이다. 출처 이름은 명세의 '출처' 줄을 따랐다.
   URL과 원문 대조는 아직 하지 않았다 → status 'todo'. searcher가 원문을 확인하면 url·accessed를 채우고 verified로 바꾼다.
   명세에 '추정'이라고 표시된 값은 note에 적어 둔다(검증 후 status 'estimate'). */
window.FACTS = (() => {
  const F = {};
  const S = (publisher, title, date) => ({ publisher, title, url: '', date });
  const add = (id, display, claim, asOf, source, extra = {}) => { F[id] = { claim, display, asOf, source, accessed: null, status: 'todo', ...extra }; };

  /* 인수 계약 */
  const K8 = S('NVIDIA', 'SEC Form 8-K', '2026-09-02');
  add('deal-usd', '$12.93B', 'NVIDIA의 Hugging Face 인수 계약 금액', '2026-09-02', K8, { value: 12.93 });
  add('deal-usd-ko', '129억 달러', '인수 금액(한글 표기, $12.93B)', '2026-09-02', K8);
  add('deal-krw', '≈ 18조 원', '인수 금액의 원화 환산', '2026-09-02', K8, { note: '환율 1,400원/달러 가정' });
  add('deal-date', '2026.9.2', '확정 계약 체결일', '2026-09-02', K8);
  add('deal-year', '2026', '인수 계약 연도', '2026-09-02', K8);
  add('deal-close', '2027 상반기', '거래 종결 예정 시점', '2026-09-02', K8);
  add('deal-payout', '≈ $11.9B', '주주 지급액', '2026-09-02', K8, { value: 11.9 });
  add('deal-retention', '≈ $1.0B', '직원 리텐션(최대)', '2026-09-02', K8, { value: 1.0 });
  add('deal-rev-multiple', '약 86배', '인수가 ÷ 추정 매출', '2026-09', S('Sacra 등', '매출 추정치 기반 계산', '2026'), { note: '추정' });

  /* NVIDIA의 2025년 투자 제안 */
  const FT = S('Fortune · Galaxy Research', 'NVIDIA 투자 제안과 거절 보도', '2026-09');
  add('nv-offer-year', '2025', 'NVIDIA가 투자를 제안한 해', '2025', FT);
  add('nv-offer-amount', '$500M', 'NVIDIA의 투자 제안 금액', '2025', FT);
  add('nv-offer-valuation', '$7B', '제안 조건의 기업가치', '2025', FT);

  /* Hub 규모 */
  const NVA = S('NVIDIA', 'Hugging Face 인수 발표', '2026-09');
  add('hub-models', '300만+', 'Hub 공개 모델 수', '2026-09', NVA);
  add('hub-users', '1,800만+', 'Hub 개발자·연구자 수', '2026-09', NVA);
  add('hub-orgs', '20만+', 'HF를 사용하는 기업 수', '2026-09', NVA);

  /* 시리즈 D */
  const SD = S('Axios · Fortune · Futurum Group', '시리즈 D 투자자 구성', '2023-08');
  add('series-d-date', '2023.8', '시리즈 D 시점', '2023-08', SD);
  add('series-d-year', '2023', '시리즈 D 연도', '2023-08', SD);
  add('series-d-amount', '$235M', '시리즈 D 조달액', '2023-08', SD);
  add('series-d-valuation', '$4.5B', '시리즈 D 기업가치', '2023-08', SD);
  add('quote-switzerland', '“Switzerland for AI”', '클레망 들랑그 CEO가 시리즈 D 당시 HF를 표현한 말', '2023-08', SD);
  add('exit-multiple', '약 2.9배', '인수가 ÷ 2023 기업가치($12.93B ÷ $4.5B)', '2026-09', S('Futurum Group · Fortune', '인수 분석', '2026-09'));

  /* 매출 */
  const RV = S('회사 발표 · 보도 · Sacra 등', '연 매출 추정(비감사)', '2026');
  add('rev-fireworks', '$10억+', 'Fireworks AI 연 매출', '2026', RV, { value: 10, note: '추정' });
  add('rev-together', '≈$8억', 'Together AI 연 매출', '2026', RV, { value: 8, note: '추정' });
  add('rev-hf', '≈$1.5억', 'Hugging Face 연 매출', '2026', RV, { value: 1.5, note: '추정' });
  add('rev-per-user', '≈ $8', 'HF 사용자 1인당 연 매출', '2026', RV, { note: '추정' });

  /* 요금 · 중개 */
  const IP = S('Hugging Face', 'HF Docs 「Inference Providers」 · 공개 요금(2026)', '2026');
  add('ip-fee', '0%', 'Inference Providers 중개 수수료(파트너 정가 그대로)', '2026', IP);
  add('ip-hf-share', '$0', 'Inference Providers 거래에서 HF에 남는 몫', '2026', IP);

  /* 수요 집중 */
  const SO = S('Hugging Face · Longpre et al.', 'State of Open Source on Hugging Face: Spring 2026 · Economies of Open Intelligence', '2026');
  add('hub-lowdl-share', '≈ 50%', '다운로드 200회 미만인 모델의 비중', '2026', SO);
  add('hub-lowdl-n', '200회', '위 기준의 다운로드 수', '2026', SO);
  add('hub-top-share', '49.6%', '상위 0.01% 모델이 차지하는 다운로드 비중', '2026', SO);
  add('hub-top-pct', '0.01%', '위 기준의 상위 비율', '2026', SO);

  /* 칩 시장 */
  add('amd-anthropic-gw', '최대 2GW', 'Anthropic–AMD MI450 계약 규모', '2026-07', S('Anthropic 발표(Constellation Research) · eWeek', 'AMD MI450 계약', '2026-07'));
  add('amd-anthropic-date', '2026.7', 'Anthropic–AMD 계약 시점', '2026-07', S('eWeek', 'AMD MI450 계약', '2026-07'));
  add('openai-amd-date', '2025.10', 'OpenAI–AMD 계약 시점', '2025-10', S('OpenAI · AMD', '공동 발표', '2025-10'));
  add('dgx-cloud-year', '2025', 'DGX Cloud 축소 시점', '2025', S('Futurum Group', 'DGX Cloud 분석', '2025'));

  /* 규제 */
  add('doj-date', '2026.10', '미 법무부 검토 보도 시점', '2026-10', S('The Decoder(Reuters 보도 인용)', '미 법무부의 인수 검토', '2026-10'));

  /* 선례 */
  add('gh-year', '2018', 'Microsoft의 GitHub 인수 연도', '2018-06', S('Microsoft', 'GitHub 인수 발표', '2018-06'));
  add('gh-price', '$7.5B', 'GitHub 인수 금액', '2018-06', S('Microsoft', 'GitHub 인수 발표', '2018-06'));
  add('gh-indep', '7년', 'GitHub 독립 운영 기간', '2025-08', S('GitHub Blog', 'CEO 사임 · 조직 편입', '2025-08'));
  add('gh-ceo-year', '2025', 'GitHub CEO 사임 · MS 조직 편입 연도', '2025-08', S('GitHub Blog', 'CEO 사임 · 조직 편입', '2025-08'));
  add('android-year', '2005', 'Google의 Android 인수 연도', '2005', S('Android Authority', 'Android 인수와 AOSP', '2025-03'));
  add('android-branch-year', '2025', 'Android 개발을 내부 브랜치로 옮긴 해', '2025-03', S('Android Authority', 'AOSP 개발 방식 변경', '2025-03'));
  add('mysql-year', '2010', 'Oracle의 Sun(MySQL) 인수 연도', '2010-01', S('Oracle', 'Sun 인수 완료', '2010-01'));

  return F;
})();
