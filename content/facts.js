/* 사실 레지스트리. 소유: searcher. 화면의 모든 수치·날짜·인용은 여기서만 가져온다({{id}}).
   항목: claim, display(화면 표기), value?(차트 길이용 숫자), asOf, source{publisher,title,url,date}, accessed, status(todo|verified|estimate), note?

   2026-12-08: 아래 항목은 모두 발표자가 준 문구(장별 명세)를 그대로 옮긴 것이다. 출처 이름은 명세의 '출처' 줄을 따랐다.
   URL과 원문 대조는 아직 하지 않았다 → status 'todo'. searcher가 원문을 확인하면 url·accessed를 채우고 verified로 바꾼다.
   2026-12-10: 발표자가 준 URL 원문과 대조한 항목은 url이 있고 status가 verified/estimate다(OK/EST).
   명세에 '추정'이라고 표시된 값은 note에 적어 둔다(검증 후 status 'estimate'). */
window.FACTS = (() => {
  const F = {};
  const S = (publisher, title, date, url = '') => ({ publisher, title, url, date });
  const OK = { accessed: '2026-12-10', status: 'verified' }, EST = { accessed: '2026-12-10', status: 'estimate' };
  const add = (id, display, claim, asOf, source, extra = {}) => { F[id] = { claim, display, asOf, source, accessed: null, status: 'todo', ...extra }; };

  /* 인수 계약 */
  const K8 = S('NVIDIA', 'SEC Form 8-K', '2026-09-02', 'https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000078/nvda-20260902.htm');
  const FO = S('Fortune', 'Hugging Face goes from a ‘scrappy’ startup named after an emoji to $13 billion Nvidia acquisition', '2026-09-03', 'https://fortune.com/2026/09/03/hugging-face-goes-from-a-scrappy-startup-named-after-an-emoji-to-13-billion-nvidia-acquisition/');
  const TOTAL = { ...OK, note: '8-K에는 총액이 없다(주주 지급 약 $11.9B + 리텐션 최대 약 $1.0B). 총액 $12,930,300,000은 Fortune이 인용한 NVIDIA 블로그의 수치' };
  add('deal-usd', '$12.93B', 'NVIDIA의 Hugging Face 인수 계약 금액', '2026-09-02', FO, { value: 12.93, ...TOTAL });
  add('deal-usd-ko', '129억 달러', '인수 금액(한글 표기, $12.93B)', '2026-09-02', FO, TOTAL);
  add('deal-krw', '≈ 18조 원', '인수 금액의 원화 환산', '2026-09-02', K8, { note: '환율 1,400원/달러 가정' });
  add('deal-date', '2026.9.2', '확정 계약 체결일', '2026-09-02', K8);
  add('deal-year', '2026', '인수 계약 연도', '2026-09-02', K8);
  add('deal-close', '2027 상반기', '거래 종결 예정 시점', '2026-09-02', K8, OK);
  add('deal-payout', '≈ $11.9B', '주주 지급액', '2026-09-02', K8, { value: 11.9, ...OK });
  add('deal-retention', '≈ $1.0B', '직원 리텐션(최대)', '2026-09-02', K8, { value: 1.0, ...OK });
  add('deal-rev-multiple', '약 86배', '인수가 ÷ 추정 매출', '2026-09', S('Sacra 등', '매출 추정치 기반 계산', '2026'), { note: '추정' });

  /* NVIDIA의 2025년 투자 제안 */
  const OFFER = { ...OK, note: 'Fortune이 FT 보도를 인용. HF CEO는 이 제안을 확인해 주지 않았다' };
  add('nv-offer-year', '2025', 'NVIDIA가 투자를 제안한 해', '2025', FO, OFFER);
  add('nv-offer-amount', '$500M', 'NVIDIA의 투자 제안 금액', '2025', FO, OFFER);
  add('nv-offer-valuation', '$7B', '제안 조건의 기업가치', '2025', FO, OFFER);

  /* HF가 먼저 접근(10장) */
  const YF = S('Yahoo Finance(Quartz)', 'Nvidia acquires Hugging Face in $12.9 billion deal', '2026-09-03', 'https://finance.yahoo.com/technology/ai/articles/nvidia-acquires-hugging-face-12-124153957.html');
  add('hf-approach-when', '2026년 여름', '들랑그 CEO가 젠슨 황에게 거래 가능성을 먼저 타진한 시점', '2026-09-03', YF, { ...OK, note: '들랑그 본인이 CNBC에 밝힌 내용을 기사가 인용(“over the summer”)' });
  add('hf-ceo-needs', '더 많은 자원 · 규모 · 가시성이 필요했다', '들랑그 CEO 발언: “it needed more, more resources, more scale, more visibility”', '2026-09-03', YF, { ...OK, note: 'CNBC 인터뷰 인용, 우리말 번역' });

  /* 기업 소개 (3장) */
  const HFA = S('Hugging Face', '회사 소개 · GitHub 저장소 이력', '');
  add('hf-founded-year', '2016', 'Hugging Face 설립 연도(뉴욕, 10대용 챗봇 앱으로 출발)', '2016', HFA);
  add('hf-lib-year', '2018', '오픈소스 NLP 라이브러리 첫 공개 연도(pytorch-pretrained-bert, 현 transformers)', '2018-11', HFA);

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

  /* 허브 비교(5장) */
  add('cmp-hf-rev', '≈ $1.5억', 'Hugging Face 연환산 매출(ARR)', '2026-08', S('Sacra', 'Hugging Face revenue, valuation & funding', '2026-08', 'https://sacra.com/c/hugging-face'), { ...EST, note: 'Sacra 추정 ARR $150M(2026년 8월). 회사 발표가 아님' });
  add('cmp-hf-users', '1,800만', 'Hub 사용자 수', '2026', NVA);
  add('cmp-hf-per', '≈ $8', 'HF 사용자 1인당 연 매출(매출÷사용자 수)', '2026', S('계산', 'cmp-hf-rev ÷ cmp-hf-users', '2026'), { note: '계산·추정' });
  add('cmp-hf-val', '$129.3억', 'NVIDIA의 HF 인수가($12.93B)', '2026', K8);
  const TC = S('TechCrunch', 'Microsoft의 GitHub 인수 보도', '2018-06');
  add('cmp-gh-rev', '$2억~3억', 'GitHub 연 매출(인수 시점)', '2018-06', TC, { note: '보도' });
  add('cmp-gh-users', '2,800만', 'GitHub 사용자 수(인수 시점)', '2018-06', TC);
  add('cmp-gh-per', '$7~11', 'GitHub 사용자 1인당 연 매출(매출÷사용자 수)', '2018-06', S('계산', 'cmp-gh-rev ÷ cmp-gh-users', '2018'), { note: '계산' });
  add('cmp-gh-val', '$75억', 'Microsoft의 GitHub 인수가($7.5B)', '2018-06', TC);
  add('cmp-dk-rev', '$2.07억', 'Docker ARR', '2024', S('Sacra', 'Docker ARR', '2024'), { note: 'ARR' });
  add('cmp-dk-users', '2,000만+', 'Docker 월간 개발자 수', '2024-07', S('Docker', '회사 발표', '2024-07'), { note: '월간' });
  add('cmp-dk-per', '≈ $10', 'Docker 사용자 1인당 연 매출(ARR÷사용자 수)', '2024', S('계산', 'cmp-dk-rev ÷ cmp-dk-users', '2024'), { note: '계산' });
  add('cmp-dk-val', '$21억', 'Docker 기업가치(2022 투자 라운드)', '2022-03', S('Docker', '2022 투자 발표', '2022-03'));

  /* 수요 집중 */
  const SO = S('Hugging Face', 'State of Open Source on Hugging Face: Spring 2026', '2026-03-17', 'https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026');
  add('hub-lowdl-share', '≈ 50%', '다운로드 200회 미만인 모델의 비중', '2026-03', SO, OK);
  add('hub-lowdl-n', '200회', '위 기준의 다운로드 수', '2026-03', SO, OK);
  add('hub-top-share', '49.6%', '상위 0.01% 모델이 차지하는 다운로드 비중', '2026-03', SO, OK);
  add('hub-top-pct', '0.01%', '위 기준의 상위 비율', '2026-03', SO, OK);
  add('hub-top-n', '200개', '상위 0.01%에 해당하는 모델 수', '2026-03', SO, { ...OK, note: '원문: “the top 200 most downloaded models, or 0.01% of models, comprise 49.6% of all downloads”. 2026년 봄 기준이라 hub-models(2026.9, 300만+)로 계산한 값과 다르다' });

  /* 칩 시장 */
  add('amd-anthropic-gw', '최대 2GW', 'Anthropic–AMD MI450 계약 규모', '2026-07', S('Anthropic 발표(Constellation Research) · eWeek', 'AMD MI450 계약', '2026-07'));
  add('amd-anthropic-date', '2026.7', 'Anthropic–AMD 계약 시점', '2026-07', S('eWeek', 'AMD MI450 계약', '2026-07'));
  const MA = S('SiliconANGLE', 'Anthropic to buy up to 2 gigawatts of GPU capacity from AMD', '2026-07-22', 'https://siliconangle.com/2026/07/22/anthropic-buy-two-gigawatts-gpu-capacity-amd');
  add('meta-amd-gw', '최대 6GW', 'Meta가 발표한 AMD GPU 구매 계획 규모', '2026-02', MA, OK);
  add('meta-amd-date', '2026.2', 'Meta의 AMD GPU 구매 발표 시점', '2026-02', MA, OK);
  add('openai-amd-date', '2025.10', 'OpenAI–AMD 계약 시점', '2025-10', S('OpenAI · AMD', '공동 발표', '2025-10'));
  add('dgx-cloud-year', '2025', 'DGX Cloud 축소 시점', '2025', S('Futurum Group', 'DGX Cloud 분석', '2025'));

  /* 규제 */
  add('doj-date', '2026.10', '미 법무부 검토 보도 시점', '2026-10', S('The Decoder(Reuters 보도 인용)', '미 법무부의 인수 검토', '2026-10'));

  /* NVIDIA 약속 · 유인 비교(11장) */
  add('nv-pledge-date', '2026.9', 'NVIDIA가 8-K·블로그로 플랫폼 개방 약속을 밝힌 시점', '2026-09', S('NVIDIA', 'SEC Form 8-K · NVIDIA Blog', '2026-09'));
  const NVQ = S('NVIDIA', 'Q2 FY27 실적 발표', '2026-08');
  add('nv-dc-q', '$890억', 'NVIDIA 데이터센터 분기 매출(Q2 FY27)', '2026-08', NVQ, { value: 89 });
  add('nv-q-label', 'Q2 FY27', 'nv-dc-q의 회계 분기', '2026-08', NVQ);
  add('q-days', '91일', '한 분기의 일수(환산 기준)', '2026-08', S('계산', '분기 일수', '2026'), { note: '계산' });
  const HRS = S('계산', 'cmp-hf-rev ÷ (nv-dc-q ÷ q-days ÷ 24)', '2026');
  add('hf-rev-hours-exact', '약 3.7시간', 'HF 연 매출(≈$1.5억)이 NVIDIA 데이터센터 매출 몇 시간 분량인지: 1.5억 ÷ (890억 ÷ 91일 ÷ 24시간) ≈ 3.68', '2026', HRS, { note: '계산·추정(HF 매출이 추정치)' });
  add('hf-rev-hours', '≈ 4시간', 'hf-rev-hours-exact의 반올림 표기', '2026', HRS, { note: '계산·추정' });

  /* 선례 */
  add('gh-year', '2018', 'Microsoft의 GitHub 인수 연도', '2018-06', S('Microsoft', 'GitHub 인수 발표', '2018-06'));
  add('gh-price', '$7.5B', 'GitHub 인수 금액', '2018-06', S('Microsoft', 'GitHub 인수 발표', '2018-06'));
  add('gh-indep', '7년', 'GitHub 독립 운영 기간', '2025-08', S('GitHub Blog', 'CEO 사임 · 조직 편입', '2025-08'));
  add('gh-ceo-year', '2025', 'GitHub CEO 사임 · MS 조직 편입 연도', '2025-08', S('GitHub Blog', 'CEO 사임 · 조직 편입', '2025-08'));
  add('android-year', '2005', 'Google의 Android 인수 연도', '2005', S('Android Authority', 'Android 인수와 AOSP', '2025-03'));
  add('android-branch-year', '2025', 'Android 개발을 내부 브랜치로 옮긴 해', '2025-03', S('Android Authority', 'AOSP 개발 방식 변경', '2025-03'));
  add('mysql-year', '2010', 'Oracle의 Sun(MySQL) 인수 연도', '2010-01', S('Oracle', 'Sun 인수 완료', '2010-01'));
  add('mariadb-year', '2009', 'MySQL 창업자 비데니우스가 MariaDB로 갈라져 나온 해', '2009-05-14', S('@IT', 'MySQLがフォークか、オープンアライアンスが誕生', '2009-05-14', 'https://atmarkit.itmedia.co.jp/news/200905/14/mysql.html'),
    { ...OK, note: 'Oracle의 Sun 인수 발표(2009.4) 뒤 5월 13일 Open Database Alliance 설립 = 기사 표현으로 “사실상의 포크 선언”. MariaDB 개발 자체는 그 전에 이미 시작돼 있었다' });

  /* 14장 제언의 선례 */
  const EC = S('European Commission', 'Mergers: Commission clears acquisition of Activision Blizzard by Microsoft, subject to conditions (IP/23/2705)', '2023-05-15', 'https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_23_2705/IP_23_2705_EN.pdf');
  add('ms-atvi-term', '10년', 'EU가 MS–Activision 승인 조건으로 받은 라이선스 약속의 기간', '2023-05-15', EC, { ...OK, note: '클라우드 게임 스트리밍 라이선스 약속. 독립 감독인(independent trustee)이 이행을 감시한다(PC Gamer 보도도 같음). 14장 카드 01의 “예: 10년”은 이 선례에서 가져온 제안값' });
  add('ms-atvi-year', '2023', 'EU의 MS–Activision 조건부 승인 연도', '2023-05-15', EC, OK);
  add('safetensors-date', '2026년 4월', 'safetensors의 PyTorch Foundation 합류 시점', '2026-04-08', S('Hugging Face', 'Safetensors is Joining the PyTorch Foundation', '2026-04-08', 'https://huggingface.co/blog/safetensors-joins-pytorch-foundation'), { ...OK, note: '상표·저장소·거버넌스가 Linux Foundation으로 이관' });

  return F;
})();
