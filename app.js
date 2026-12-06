/* ==========================================================================
   Busan 2027 Budget Interactive Briefing — Data & Interactivity
   Source: 11-9(월) 보도자료_요약.pdf
   ========================================================================== */

const PILLARS = [
  {
    id: 1,
    theme: 'sec1',
    shortName: '해양수도',
    title: '세계를 연결하는 해양수도',
    bridge: '북극항로·해양AI·글로벌 관광·생활체육으로 도약하는 첫걸음',
    headline: '전년 대비 30.7% 대폭 증액, 1조 89억 원 집중 투자',
    budgetNum: 10089,
    budgetText: '1조 89억 원',
    prevText: '7,716억 원',
    growth: 30.7,
    growthText: '+30.7%',
    diffText: '+2,373억 원',
    color: '#CCDEF6',
    accent: '#90A1B5',
    tasks: [
      {
        name: '해양수도 부산 핵심 기반 구축',
        budget: '2,645억 원',
        delta: '+879억',
        items: [
          { title: '이전 해운기업 이주정착금', detail: '직원·동반가족 1인 200만 원 등 7개 항목', amount: '20억', isNew: true },
          { title: '유치기업 · 지방투자촉진 보조금', detail: '유치기업 11개사(377억), 지방투자 4개사(343억)', amount: '720억', isNew: false },
          { title: '북극항로 시범운항 · 연관산업 생태계', detail: '시범운항 유류비 5억, 연관산업 생태계 5억', amount: '10억', isNew: true },
          { title: '국제물류·가덕도 공항복합도시·TRX', detail: '국제물류진흥(5억), 공항복합도시(6억), 부울경 TRX 타당성(7억)', amount: '18억', isNew: true },
          { title: '북항 돔 아레나 · 오페라하우스', detail: '북항 복합형 돔 아레나 용역(4억), 오페라하우스 시범공연', amount: '4억+', isNew: true },
          { title: '암남동 방재호안 2단계 · 함정 MRO', detail: '방재호안 2단계(250억), 방산혁신 함정 MRO(38억)', amount: '288억', isNew: false },
          { title: '수산식품 클러스터 · 시험인증센터', detail: '수산식품 클러스터(262억), 수산기자재 시험인증센터(40억)', amount: '302억', isNew: false }
        ]
      },
      {
        name: '해양 AI 대전환 선도도시',
        budget: '1,040억 원',
        delta: '+358억',
        items: [
          { title: 'K-해양 AI벨트 세부 실행계획', detail: '항만·국방·조선·문화 4대 분야 국비 유치', amount: '5억', isNew: true },
          { title: '명지녹산 AX실증산단 · 엣지 AI센터', detail: '소부장특화 AX실증산단(26억), 엣지 AI데이터 실증센터(21억)', amount: '47억', isNew: true },
          { title: 'AI 기반 공조부품 성능평가 인프라', detail: '시험·인증 장비 도입 및 평가 고도화', amount: '18억', isNew: true },
          { title: '중소기업 · 소상공인 AI 에이전트', detail: '중소기업 AI업무 에이전트(5억), 소상공인 AI 플랫폼(5억)', amount: '10억', isNew: true },
          { title: '지능형 교통 신호체계 고도화', detail: 'AI 기반 스마트 교통관리시스템 구축', amount: '19억', isNew: true },
          { title: '청년 AI 허브 · AI 지역확산 지원', detail: '청년 AI 허브 조성(8억), AI 지역확산 지원(10억)', amount: '18억', isNew: false }
        ]
      },
      {
        name: '세계가 찾는 라이프스타일 관광도시',
        budget: '4,028억 원',
        delta: '+615억',
        items: [
          { title: '관광수용태세 개선 · 유라시아플랫폼', detail: '관광수용태세 개선(120억), 유라시아플랫폼 관광거점(18억)', amount: '138억', isNew: false },
          { title: '노후 숙박 밸류업 · 빈집 숙박 전환', detail: '총 1,000억 대출 이차보전, 빈집 통합 숙박 전환(16억)', amount: '16억+', isNew: true },
          { title: '크루즈 관광 · 해운대 관광특구', detail: '크루즈 수용태세(12억)·유치마케팅(15억), 해운대 관광특구(20억)', amount: '47억', isNew: true },
          { title: '낙동선셋 화명 · 아미산 낙조 명소화', detail: '낙동선셋 화명 에코파크(24억), 아미산 낙조(34억)', amount: '58억', isNew: false },
          { title: '벡스코 제3전시장 본공사 착공', detail: '글로벌 MICE 인프라 확충 및 본공사 본격화', amount: '190억', isNew: false },
          { title: '글로벌 포럼 · 미술관 · 문화재단', detail: '세계항구도시협회 총회(14억)·세계유산 포럼(20억), 시립·현대미술관(65억), 문화재단(179억)', amount: '278억', isNew: false }
        ]
      },
      {
        name: '시민 체감 모두의 스포츠 도시',
        budget: '2,376억 원',
        delta: '+521억',
        items: [
          { title: '공공용지 생활체육 · 동네체육센터', detail: '공공용지 생활체육시설 10개소(80억), 동네체육센터 10개소(20억)', amount: '100억', isNew: true },
          { title: '반다비 · 엄궁 국민체육센터', detail: '반다비 체육센터(66억), 사상구 엄궁 국민체육센터(20억)', amount: '86억', isNew: false },
          { title: '화명 야외수영장 · 에코로드', detail: '화명 야외수영장 사계절 놀이시설(31억), 양산~다대포·가덕도 에코로드(6억)', amount: '37억', isNew: false },
          { title: '파크골프장 통합예약 · 어르신 강좌', detail: '파크골프장 10곳 통합예약시스템(19억), 어르신 스포츠강좌(22억)', amount: '41억', isNew: false },
          { title: '전국 생활체육대축전 · 브릿지 투어', detail: '전국(장애인) 생활체육대축전(93억), 세븐브릿지 투어(13억), 브릿지마라톤(7억)', amount: '113억', isNew: true },
          { title: '행복마일리지 인센티브', detail: '시민 건강 걷기·생활체육 참여 인센티브 확대', amount: '17억', isNew: false }
        ]
      }
    ]
  },
  {
    id: 2,
    theme: 'sec2',
    shortName: '혁신경제',
    title: '미래를 열어가는 혁신경제도시',
    bridge: '민생경제 회복부터 첨단산업·R&D·청년 정주까지 선순환 구축',
    headline: '전년 대비 24.9% 확대, 1조 32억 원으로 지역경제 활력 제고',
    budgetNum: 10032,
    budgetText: '1조 32억 원',
    prevText: '8,030억 원',
    growth: 24.9,
    growthText: '+24.9%',
    diffText: '+2,002억 원',
    color: '#D0DEC4',
    accent: '#AFBCA0',
    tasks: [
      {
        name: '민생경제 활력 제고',
        budget: '3,858억 원',
        delta: '+1,420억',
        items: [
          { title: '지역사랑상품권 인센티브 보상금', detail: '총 1조 5천억 발행, 연중 10% 캐시백(월 50만 원 한도)', amount: '1,200억', isNew: false },
          { title: '1만원 임대료 빈점포 다시채움', detail: '5개 권역 50개 빈점포 창업·입점 지원', amount: '5억', isNew: true },
          { title: '2027 신규 정책자금 이차보전', detail: '총 1조 3,220억 규모(소상공인 663억, 중소기업 465억)', amount: '1,128억', isNew: false },
          { title: '부산신용보증재단 출연 확대', detail: '지역 소상공인·중소기업 보증 여력 확충', amount: '52억', isNew: false }
        ]
      },
      {
        name: '지역산업 혁신생태계 조성',
        budget: '1,343억 원',
        delta: '+95억',
        items: [
          { title: '그린스타트업타운 · 글로벌 창업허브', detail: '그린스타트업타운(30억), 글로벌 창업허브 부산(20억) 조성 마무리', amount: '50억', isNew: false },
          { title: '해양수도 벤처펀드 조성', detail: '해양·첨단 분야 유망 스타트업 투자 재원 신설', amount: '50억', isNew: true },
          { title: '전력반도체 테스트베드 · SMR 센터', detail: '전력반도체 테스트베드(151억), SMR 제작지원센터(24억)', amount: '175억', isNew: false },
          { title: '산업단지 업종확대 · 문화선도산단', detail: '28개 산단 유치업종 확대 용역(6억), 서부산스마트밸리 문화선도산단(15억)', amount: '21억', isNew: true }
        ]
      },
      {
        name: '미래성장 인재·연구혁신',
        budget: '3,742억 원',
        delta: '+40억',
        items: [
          { title: '동남권 지역자율 R&D · 공유대학', detail: '동남권 지역자율 R&D(15억), 동남권 공유대학 운영(45억)', amount: '60억', isNew: true },
          { title: '탄성소재연구소 · 중입자가속기', detail: "탄성소재연구소('27 하반기 개소, 8억), 중입자가속기 마무리('27 말 개소, 2억)", amount: '10억', isNew: false },
          { title: '지역성장 인재양성체계 구축', detail: '지역 대학 혁신 및 산업 연계 인재 양성 지원', amount: '1,440억', isNew: false },
          { title: '부산청년미래인재학교 운영', detail: '미래 산업 맞춤형 지역 청년 핵심 인재 육성', amount: '15억', isNew: true }
        ]
      },
      {
        name: '청년이 모여드는 미래도시',
        budget: '1,089억 원',
        delta: '+447억',
        items: [
          { title: '중소기업 3년 이상 근속장려금', detail: '중소기업 장기근속 청년 2년간 최대 240만 원 지원', amount: '35억', isNew: false },
          { title: '부산청년 첫경력 보장사업', detail: '1년 일경험 지원(공공형 300명 84억 · 민간형 700명 177억)', amount: '261억', isNew: false },
          { title: '청년 자산형성 · 자기 탐색 보장제', detail: '청년 자산형성 지원(7천 명, 187억), 자기 탐색 보장제(2억)', amount: '189억', isNew: false },
          { title: '청년 월세플러스 · 임차보증금 이자', detail: '청년 월세플러스(중위 100~120% 월 20만 원, 신규 25억), 대출이자(2~3%, 25억)', amount: '50억', isNew: true }
        ]
      }
    ]
  },
  {
    id: 3,
    theme: 'sec3',
    shortName: '균형성장',
    title: '어디나 살기좋은 균형성장도시',
    bridge: '도시공간·스마트 안전·저탄소 그린파크·통합 대중교통 혁신',
    headline: '전년 대비 12.8% 증가한 1조 7,519억 원으로 도시 전역 균형 발전',
    budgetNum: 17519,
    budgetText: '1조 7,519억 원',
    prevText: '1조 5,534억 원',
    growth: 12.8,
    growthText: '+12.8%',
    diffText: '+1,985억 원',
    color: '#E7E1D5',
    accent: '#CAC4B8',
    tasks: [
      {
        name: '미래지향적 도시공간 혁신',
        budget: '3,906억 원',
        delta: '+146억',
        items: [
          { title: '중앙대로 확장 · 엄궁대교 · 승학터널', detail: "중앙대로 확장('27.6. 준공 558억), 엄궁대교(530억), 승학터널(286억)", amount: '1,374억', isNew: false },
          { title: '수정산터널 통행료 무료화 재정지원', detail: "'27.4. 민자운영 종료에 따른 통행료 무료화 전환", amount: '186억', isNew: false },
          { title: '2040 도시기본계획 · 공간혁신 플랜', detail: '2040 부산도시기본계획(5억), 도시공간혁신 마스터플랜(2억)', amount: '7억', isNew: true },
          { title: '도시재생사업 12곳 추진', detail: '망미동(69억), 부곡3지구(35억) 등 원도심·노후주거지 정비', amount: '104억+', isNew: false }
        ]
      },
      {
        name: '현장중심 스마트 안전도시',
        budget: '2,009억 원',
        delta: '+437억',
        items: [
          { title: '공장·창고 9,083동 화재안전 실태조사', detail: '대형 화재 예방을 위한 전수 안전 실태조사', amount: '24억', isNew: true },
          { title: '특수구급차 · 소방차량 교체 · 소방정', detail: '특수구급차 21대(38억), 소방차량 16대(55억) 교체 및 소방정 건조', amount: '93억+', isNew: false },
          { title: '자연재해 · 풍수해 · 붕괴위험지 정비', detail: '자연재해 16곳·풍수해 3곳·붕괴위험 3곳(민락1 58억, 반여1 49억, 영선3 12억)', amount: '119억+', isNew: false }
        ]
      },
      {
        name: '저탄소 그린·파크시티 조성',
        budget: '4,570억 원',
        delta: '+1,001억',
        items: [
          { title: '시민 기후보험 가입 지원', detail: '온열·한랭·감염병 진단비 10만 원, 사망위로금 300만 원 등', amount: '8억', isNew: true },
          { title: '전기자동차 구매지원 확대', detail: '보급 목표 9,096대 → 9,400대로 확대 지원', amount: '903억', isNew: false },
          { title: '동천본류 비점오염 저감사업', detail: "'27.12. 준공 목표, 도심 하천 수질 획기적 개선", amount: '133억', isNew: false },
          { title: '동물원 · 어린이대공원 · 사상숲체험관', detail: "동물원 개선(30억), 대공원 노후관로(17억), 사상숲체험 교육관('27 하반기 준공 33억)", amount: '80억', isNew: false }
        ]
      },
      {
        name: '지속가능한 시민교통 체계 구축',
        budget: '7,034억 원',
        delta: '+401억',
        items: [
          { title: '부산형 대중교통 통합패스 일원화', detail: "'27.5.부터 대중교통비 환급(555억) + 통합할인제(200억) 통합 운영", amount: '755억', isNew: false },
          { title: '도시철도 양산선 · 2호선 연결구간 운영', detail: "'27.1. 양산선 개통에 맞춘 2호선 연결구간 운영 지원", amount: '38억', isNew: true },
          { title: '교통안전시설 정비', detail: '도로 노면표시 불량구간 30km 등 교통안전 인프라 개선', amount: '33억', isNew: false }
        ]
      }
    ]
  },
  {
    id: 4,
    theme: 'sec4',
    shortName: '시민행복',
    title: '모두가 건강한 시민행복도시',
    bridge: '출산·돌봄부터 노후·필수의료까지 생애주기 전방위 안전망 강화',
    headline: '전년 대비 11.9% 증가, 9조 540억 원으로 가장 두터운 민생·복지 투자',
    budgetNum: 90540,
    budgetText: '9조 540억 원',
    prevText: '8조 946억 원',
    growth: 11.9,
    growthText: '+11.9%',
    diffText: '+9,594억 원',
    color: '#EDEDE1',
    accent: '#D9D9CD',
    tasks: [
      {
        name: '두터운 복지로 함께하는 상생도시',
        budget: '4조 3,438억 원',
        delta: '+5,928억',
        items: [
          { title: '부산형 통합돌봄 대상자 확대', detail: '지원 대상 1.4만 명 → 2만 명으로 대폭 확대', amount: '160억', isNew: false },
          { title: '우선드림긴급복지 신설', detail: '위기가구 생계비 30만 원 선지급 긴급 안전망 구축', amount: '372억', isNew: true },
          { title: '장애인연금 확대 · 발달장애인 보험', detail: '3급 단일장애인까지 확대(1,212억), 발달장애인 배상책임보험(신규 7억)', amount: '1,219억', isNew: false },
          { title: '전세피해 임차인 월세지원 연장', detail: '민간주택 월세 지원 기간 2년 → 3년 연장', amount: '16억', isNew: false }
        ]
      },
      {
        name: '활기찬 내일을 여는 행복도시',
        budget: '3조 332억 원',
        delta: '+2,317억',
        items: [
          { title: '기초연금 인상', detail: '월 34만 9천 원 → 38만 원으로 노후소득 보장 강화', amount: '2조 3,931억', isNew: false },
          { title: '노인요양시설 종사자 복지수당 확대', detail: '60세 이상 확대(2,345명 → 3,951명)', amount: '29억', isNew: false },
          { title: '50+복합지원센터 · 시니어 커리어링크', detail: '50+복합지원센터(신규 19억), 시니어 커리어링크(신규 4억)', amount: '23억', isNew: true },
          { title: '보훈명예수당 인상', detail: '국가유공자 예우 월 5만 원 → 6만 원 인상', amount: '45억', isNew: false }
        ]
      },
      {
        name: '따뜻한 가정을 지키는 돌봄도시',
        budget: '1조 3,847억 원',
        delta: '+1,053억',
        items: [
          { title: '혼인지원금 · 아이맞이지원금 신설', detail: '혼인 가구당 100만(118억), 아이맞이 첫째 1,000만·둘째 1,200만·셋째+ 1,500만(330억)', amount: '448억', isNew: true },
          { title: '영아반 교사 대 아동비율 개선', detail: '0세반 1:2, 1세반 1:4 개선(341억), 2세아 행사비 월 1만 원(196억)', amount: '537억', isNew: true },
          { title: '아동수당 확대 · 아동기본수당 신설', detail: '아동수당 만 10세 미만(1,976억), 아동기본수당 신설(133억, 월 20만·가정보육 +30만)', amount: '2,109억', isNew: true },
          { title: '청소년문화의 집 · 한부모 · 공공생리대', detail: '연제구 청소년문화의 집(30억), 한부모 양육비 완화 65→66%(524억), 공공생리대(22억)', amount: '576억', isNew: false }
        ]
      },
      {
        name: '건강한 삶을 지키는 안심도시',
        budget: '2,923억 원',
        delta: '+296억',
        items: [
          { title: '산모신생아 건강관리 확대', detail: '지원 대상 7,500명 → 11,000명 대폭 확대', amount: '171억', isNew: false },
          { title: '해돋이 어린이병원 · 24시 소아응급', detail: '평일 오전 7~9시 해돋이 어린이병원 2곳(신규 4억), 24시간 소아응급 1→2곳', amount: '4억+', isNew: true },
          { title: '부산 어린이병원 건립 착공', detail: "'27년 착공 본격 추진, 공공 소아전문 의료 인프라 구축", amount: '100억', isNew: false },
          { title: '응급 순차진료제 · 지역필수의사제', detail: '응급환자 순차진료제 1,200→2,370명(13억), 계약형 지역필수의사제 전문의 26명(신규 13억)', amount: '26억', isNew: true }
        ]
      }
    ]
  }
];

const FISCAL_DATA = {
  revenue: {
    title: '재원별 규모 (총 19조 3,513억 원)',
    totalLabel: '총 재원',
    totalValue: '193,513억',
    totalSub: '전년 대비 +7.9%',
    footnote: '※ 지방채는 지역개발기금 350억 원 별도 | 일반회계 국고보조금은 6조 3,908억 원으로 2026년(5조 7,848억 원) 대비 10.5% 증가함.',
    rows: [
      { group: '이전재원', label: '국고보조금', y2027: 77927, share: 40.3, y2026: 70806, diff: '+7,121', rate: '+10.1%', color: '#90A1B5' },
      { group: '자체재원', label: '지방세', y2027: 53845, share: 27.8, y2026: 53508, diff: '+337', rate: '+0.6%', color: '#CCDEF6' },
      { group: '이전재원', label: '지방교부세', y2027: 24137, share: 12.5, y2026: 18832, diff: '+5,305', rate: '+28.2%', color: '#AFBCA0' },
      { group: '내부거래 등', label: '보전수입 등', y2027: 17769, share: 9.2, y2026: 16069, diff: '+1,700', rate: '+10.6%', color: '#D0DEC4' },
      { group: '자체재원', label: '세외수입', y2027: 11585, share: 6.0, y2026: 12142, diff: '△557', rate: '△4.6%', color: '#CAC4B8' },
      { group: '지방채*', label: '지방채', y2027: 8250, share: 4.2, y2026: 7954, diff: '+296', rate: '+3.7%', color: '#E7E1D5' }
    ]
  },
  account: {
    title: '회계별 총괄 규모 (총 19조 3,513억 원)',
    totalLabel: '총괄 예산',
    totalValue: '193,513억',
    totalSub: '전년 대비 +14,202억',
    footnote: '※ 특별회계 총계는 38,237억 원(19.8%, 전년 35,265억 원 대비 +2,972억 원 / +8.4%)으로 공기업과 기타 특별회계로 구성됩니다.',
    rows: [
      { group: '일반회계', label: '일반회계', y2027: 155276, share: 80.2, y2026: 144046, diff: '+11,230', rate: '+7.8%', color: '#90A1B5' },
      { group: '특별회계', label: '기타 특별회계', y2027: 29296, share: 15.2, y2026: 26051, diff: '+3,245', rate: '+12.5%', color: '#D0DEC4' },
      { group: '특별회계', label: '공기업 특별회계', y2027: 8941, share: 4.6, y2026: 9214, diff: '△273', rate: '△3.0%', color: '#E7E1D5' }
    ]
  }
};

// Flatten all key policy items for Explorer
const ALL_POLICIES = [];
PILLARS.forEach(p => {
  p.tasks.forEach(t => {
    t.items.forEach(item => {
      ALL_POLICIES.push({
        pillarId: p.id,
        pillarShort: p.shortName,
        taskName: t.name,
        title: item.title,
        detail: item.detail,
        amount: item.amount,
        isNew: item.isNew
      });
    });
  });
});

/* ==========================================================================
   DOM Rendering Functions
   ========================================================================== */
function formatNumber(n) {
  return n.toLocaleString('ko-KR');
}

function renderAgendaCards() {
  const container = document.getElementById('agendaGrid');
  container.innerHTML = PILLARS.map(p => `
    <a href="#pillar-${p.id}" class="folder-card theme-${p.theme} interactive agenda-card">
      <div class="folder-tab">SECTION 0${p.id}</div>
      <div class="folder-body">
        <div>
          <div class="agenda-num">${p.id}</div>
          <h3 class="agenda-name">${p.title}</h3>
        </div>
        <div class="agenda-amount-row">
          <span class="agenda-amount">${p.budgetText}</span>
          <span class="agenda-growth">${p.growthText}</span>
        </div>
        <ul class="agenda-subtasks">
          ${p.tasks.map(t => `<li><span>${t.name}</span></li>`).join('')}
        </ul>
        <span class="agenda-link">세부사업 보기 →</span>
      </div>
    </a>
  `).join('');
}

function renderPillarSections() {
  const container = document.getElementById('pillarsContainer');
  container.innerHTML = PILLARS.map(p => `
    <section id="pillar-${p.id}" class="section-block" data-rail-theme="${p.theme}">
      <div class="pillar-section pillar-${p.theme}">
        <aside class="pillar-rail" aria-hidden="true">
          <span class="pillar-rail-num">${p.id}</span>
          <span class="pillar-rail-line"></span>
          <span class="pillar-rail-name">${p.shortName}</span>
        </aside>
        <div class="pillar-main">
          <div class="section-header">
            <div class="section-header-left">
              <div>
                <p class="section-eyebrow">${p.id}. ${p.title} · ${p.bridge}</p>
                <h2 class="section-title">${p.headline}</h2>
              </div>
            </div>
            <div class="section-stat-pills">
              <span class="pill pill-${p.theme}">2027안 ${p.budgetText}</span>
              <span class="pill pill-neutral">전년 ${p.prevText} (${p.growthText})</span>
            </div>
          </div>
          <div class="task-grid">
            ${p.tasks.map((t, idx) => `
              <article class="folder-card theme-${p.theme} task-card">
                <div class="folder-tab">과제 ${p.id}-${idx + 1}</div>
                <div class="folder-body">
                  <div class="task-card-head">
                    <h3 class="task-card-title">${t.name}</h3>
                    <div class="task-budget-wrap">
                      <span class="task-budget">${t.budget}</span>
                      <span class="task-delta">전년 대비 ${t.delta}</span>
                    </div>
                  </div>
                  <ul class="project-list">
                    ${t.items.map(item => `
                      <li class="project-item">
                        <div class="project-item-text">
                          ${item.isNew ? '<span class="project-tag-new">신규</span>' : ''}
                          <strong>${item.title}</strong> — ${item.detail}
                        </div>
                        <span class="project-amount-chip">${item.amount}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `).join('');
}

/* ==========================================================================
   Policy Explorer Filtering & Search
   ========================================================================== */
const explorerState = {
  filter: 'all',
  query: '',
  onlyNew: false
};

function renderExplorer() {
  const grid = document.getElementById('explorerGrid');
  const countEl = document.getElementById('explorerCount');
  const q = explorerState.query.trim().toLowerCase();

  const filtered = ALL_POLICIES.filter(item => {
    if (explorerState.filter !== 'all' && String(item.pillarId) !== explorerState.filter) return false;
    if (explorerState.onlyNew && !item.isNew) return false;
    if (q) {
      const hay = `${item.title} ${item.detail} ${item.taskName} ${item.pillarShort}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  countEl.textContent = `총 ${ALL_POLICIES.length}개 핵심사업 중 ${filtered.length}개 표시`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">조건에 맞는 핵심사업이 없습니다. 검색어나 필터를 초기화해 보세요.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="policy-chip-card sec-${item.pillarId}">
      <div class="pcc-top">
        <span class="pcc-sector">${item.pillarId}. ${item.pillarShort}</span>
        ${item.isNew ? '<span class="project-tag-new">신규</span>' : ''}
      </div>
      <h4 class="pcc-title">${item.title}</h4>
      <p class="pcc-desc">${item.detail}</p>
      <div class="pcc-footer">
        <span class="pcc-task">${item.taskName}</span>
        <span class="pcc-budget">${item.amount}</span>
      </div>
    </article>
  `).join('');
}

function initExplorer() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      explorerState.filter = btn.dataset.filter;
      renderExplorer();
    });
  });

  const searchInput = document.getElementById('policySearch');
  searchInput.addEventListener('input', e => {
    explorerState.query = e.target.value;
    renderExplorer();
  });

  const onlyNewCb = document.getElementById('onlyNewToggle');
  onlyNewCb.addEventListener('change', e => {
    explorerState.onlyNew = e.target.checked;
    renderExplorer();
  });

  renderExplorer();
}

/* ==========================================================================
   Fiscal Matrix + Interactive SVG Donut Chart (Pattern D)
   ========================================================================== */
let currentFiscalMode = 'revenue';
let highlightedSlice = -1;

function renderFiscalView(mode) {
  currentFiscalMode = mode;
  highlightedSlice = -1;
  const data = FISCAL_DATA[mode];

  // Table
  const tbody = document.getElementById('fiscalTableBody');
  const totalRow = `
    <tr class="total-row">
      <td>합계 (총계)</td>
      <td>193,513 (100.0%)</td>
      <td>179,311 (100.0%)</td>
      <td>+14,202</td>
      <td>+7.9%</td>
    </tr>
  `;
  const rowsHtml = data.rows.map((r, i) => `
    <tr class="selectable" data-slice="${i}">
      <td><span class="color-swatch-dot" style="background:${r.color}"></span>${r.label} <small style="color:var(--text-muted);font-weight:500;">(${r.group})</small></td>
      <td><strong>${formatNumber(r.y2027)}</strong> (${r.share.toFixed(1)}%)</td>
      <td>${formatNumber(r.y2026)}</td>
      <td>${r.diff}</td>
      <td>${r.rate}</td>
    </tr>
  `).join('');
  tbody.innerHTML = totalRow + rowsHtml;
  document.getElementById('fiscalFootnote').textContent = data.footnote;
  document.getElementById('fiscalTabLabel').textContent = data.title;

  // SVG Donut Chart
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const svg = document.getElementById('donutSvg');

  svg.innerHTML = data.rows.map((r, i) => {
    const segLen = (r.share / 100) * circumference;
    const dashArray = `${Math.max(segLen - 2, 1)} ${circumference}`;
    const dashOffset = -offset;
    offset += segLen;
    return `
      <circle
        class="donut-segment"
        data-slice="${i}"
        cx="125" cy="125" r="${radius}"
        stroke="${r.color}"
        stroke-dasharray="${dashArray}"
        stroke-dashoffset="${dashOffset}"
      />
    `;
  }).join('');

  // Legend
  const legend = document.getElementById('donutLegend');
  legend.innerHTML = data.rows.map((r, i) => `
    <button type="button" class="legend-item" data-slice="${i}">
      <span class="legend-left">
        <span class="color-swatch-dot" style="background:${r.color};margin:0;"></span>
        <span>${r.label}</span>
      </span>
      <strong>${r.share.toFixed(1)}%</strong>
    </button>
  `).join('');

  updateDonutCenter(-1);
  bindFiscalInteractions();
}

function updateDonutCenter(idx) {
  const data = FISCAL_DATA[currentFiscalMode];
  const labelEl = document.getElementById('donutCenterLabel');
  const valEl = document.getElementById('donutCenterValue');
  const subEl = document.getElementById('donutCenterSub');

  if (idx < 0 || idx >= data.rows.length) {
    labelEl.textContent = data.totalLabel;
    valEl.textContent = data.totalValue;
    subEl.textContent = data.totalSub;
  } else {
    const r = data.rows[idx];
    labelEl.textContent = r.label;
    valEl.textContent = `${r.share.toFixed(1)}%`;
    subEl.textContent = `${formatNumber(r.y2027)}억 (${r.rate})`;
  }

  document.querySelectorAll('#donutSvg .donut-segment').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
    el.style.opacity = (idx === -1 || i === idx) ? '1' : '0.45';
  });
  document.querySelectorAll('#fiscalTableBody tr.selectable').forEach((el, i) => {
    el.classList.toggle('highlighted', i === idx);
  });
  document.querySelectorAll('#donutLegend .legend-item').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
}

function bindFiscalInteractions() {
  const elements = document.querySelectorAll('#donutSvg .donut-segment, #fiscalTableBody tr.selectable, #donutLegend .legend-item');
  elements.forEach(el => {
    const idx = Number(el.dataset.slice);
    el.addEventListener('mouseenter', () => updateDonutCenter(idx));
    el.addEventListener('mouseleave', () => updateDonutCenter(highlightedSlice));
    el.addEventListener('click', () => {
      highlightedSlice = (highlightedSlice === idx) ? -1 : idx;
      updateDonutCenter(highlightedSlice);
    });
  });
}

/* ==========================================================================
   4-Pillar Comparison Bar Chart (Amount vs Growth Toggle)
   ========================================================================== */
function renderBarCompare(metric = 'growth') {
  const container = document.getElementById('barCompareList');
  const maxVal = metric === 'growth' ? 35 : 95000;

  container.innerHTML = PILLARS.map(p => {
    const raw = metric === 'growth' ? p.growth : p.budgetNum;
    const widthPct = Math.max(12, Math.min(100, (raw / maxVal) * 100));
    const insideText = metric === 'growth' ? p.growthText : p.budgetText;
    const rightStat = metric === 'growth' ? p.budgetText : p.growthText;

    return `
      <div class="bar-row">
        <div class="bar-row-label">
          ${p.id}. ${p.title}
          <span class="bar-row-sub">전년 ${p.prevText} (${p.diffText})</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${widthPct.toFixed(1)}%; background:${p.color}; border-right:2px solid ${p.accent};">
            ${insideText}
          </div>
        </div>
        <div class="bar-row-stat">${rightStat}</div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   Video Player Controls (assets/보도자료_모션그래픽.mp4)
   ========================================================================== */
function initVideoControls() {
  const video = document.getElementById('budgetVideo');
  const playBtn = document.getElementById('btnVideoPlay');
  const muteBtn = document.getElementById('btnVideoMute');
  const theaterBtn = document.getElementById('btnVideoTheater');
  const layout = document.getElementById('videoLayout');
  const timeEl = document.getElementById('videoTimeDisplay');
  const heroPlayBtn = document.getElementById('heroPlayVideoBtn');

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function syncPlayState() {
    playBtn.textContent = video.paused ? '▶ 재생' : '⏸ 일시정지';
  }

  playBtn.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '🔇 음소거 해제' : '🔊 음소거';
  });

  theaterBtn.addEventListener('click', () => {
    layout.classList.toggle('theater-mode');
    theaterBtn.textContent = layout.classList.contains('theater-mode') ? '◧ 기본 보기' : '⛶ 크게 보기';
  });

  document.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      video.playbackRate = Number(btn.dataset.speed);
    });
  });

  video.addEventListener('play', syncPlayState);
  video.addEventListener('pause', syncPlayState);
  video.addEventListener('loadedmetadata', () => {
    timeEl.textContent = `${fmtTime(0)} / ${fmtTime(video.duration)}`;
  });
  video.addEventListener('timeupdate', () => {
    timeEl.textContent = `${fmtTime(video.currentTime)} / ${fmtTime(video.duration)}`;
  });

  // Hero "모션그래픽 영상 보기" button scrolls & starts playback
  heroPlayBtn.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('motion').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      video.play().catch(() => {});
    }, 450);
  });

  // Quick highlight items jump into video ratio or scroll to section
  document.querySelectorAll('.video-highlight-item').forEach(item => {
    item.addEventListener('click', () => {
      const ratio = Number(item.dataset.ratio);
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration * ratio;
        video.play().catch(() => {});
      } else {
        video.play().catch(() => {});
      }
    });
  });
}

/* ==========================================================================
   PDF Preview Modal
   ========================================================================== */
function initPdfModal() {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfPreviewFrame');
  const openBtns = document.querySelectorAll('[data-open-pdf]');
  const closeBtn = document.getElementById('closePdfModal');

  function openModal() {
    if (frame && !frame.getAttribute('src')) {
      frame.setAttribute('src', 'assets/보도자료_요약.pdf');
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (frame) frame.removeAttribute('src');
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* ==========================================================================
   Dynamic Binder Rail Theme & Reading Progress on Scroll
   ========================================================================== */
const RAIL_THEMES = {
  cover:   { bg: '#EAE5DF', accent: '#90A1B5' },
  agenda:  { bg: '#F5F2ED', accent: '#90A1B5' },
  motion:  { bg: '#DEEBF4', accent: '#90A1B5' },
  sec1:    { bg: '#DEEBF4', accent: '#90A1B5' },
  sec2:    { bg: '#EDF2EB', accent: '#AFBCA0' },
  sec3:    { bg: '#E8DED5', accent: '#CAC4B8' },
  sec4:    { bg: '#E3E1D5', accent: '#D9D9CD' },
  neutral: { bg: '#EAE5DF', accent: '#90A1B5' }
};

function initScrollSync() {
  const root = document.documentElement;
  const progressBar = document.getElementById('readingProgressFill');
  const railBtns = document.querySelectorAll('.rail-btn');
  const trackedSections = document.querySelectorAll('section[id]');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      const themeKey = entry.target.dataset.railTheme || 'neutral';
      const palette = RAIL_THEMES[themeKey] || RAIL_THEMES.neutral;

      root.style.setProperty('--active-rail-bg', palette.bg);
      root.style.setProperty('--active-rail-accent', palette.accent);

      railBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === id);
      });
    });
  }, { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 });

  trackedSections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderAgendaCards();
  renderPillarSections();
  initExplorer();
  renderFiscalView('revenue');
  renderBarCompare('growth');
  initVideoControls();
  initPdfModal();
  initScrollSync();

  // Fiscal mode toggle buttons
  document.querySelectorAll('[data-fiscal-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-fiscal-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFiscalView(btn.dataset.fiscalMode);
    });
  });

  // Bar compare metric toggle buttons
  document.querySelectorAll('[data-bar-metric]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-bar-metric]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderBarCompare(btn.dataset.barMetric);
    });
  });
});
