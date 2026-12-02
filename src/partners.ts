// ─────────────────────────────────────────────────────────────
//  협력사 — /partners 목록 · /partners/[slug] 상세
//  새 협력사는 PARTNERS 배열에 항목 하나를 추가하면 페이지가 자동으로 생깁니다.
//  (이미지는 public/images/partners/<slug>/ 에 둡니다)
//  ⚠️ 개인정보(주민·법인등록번호, 직원 실명·자격 회원번호, 개인 연락처, 인감)는 넣지 않습니다. 대표자 이름은 공개 가능.
// ─────────────────────────────────────────────────────────────
export interface PartnerPhoto {
  src: string;
  caption: string;
  /** 조감도(완공 예상도)면 true */
  render?: boolean;
}
export interface Partner {
  slug: string;
  name: string;
  nameEn?: string;
  logo?: string;
  /** 협력 분야 (카드·배지에 표시) */
  field: string;
  slogan?: string;
  summary: string;
  overview: { label: string; value: string }[];
  history?: { year: string; items: string[] }[];
  mind?: { title: string; desc: string }[];
  mottos?: string[];
  organization?: string[];
  licenses?: { name: string; no?: string; issued?: string }[];
  /** 기술인력 — 이름은 가운데 글자를 가린 형태(이○호)만, 회원번호 등은 넣지 않음 */
  staff?: { total: number; detail: string; list?: { name: string; joined: string; grade: string }[] };
  records?: { total: string; highlights: string[] };
  certificates?: { src: string; title: string }[];
  photos?: PartnerPhoto[];
  contact?: { tel?: string; fax?: string; address?: string };
}

const H = '/images/partners/hiwon';
const RENDERS = new Set([11, 22, 24, 25, 27, 30, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 46]);
const HIWON_CAPTIONS = [
  '엑셀 코리아 공장', '유영산업(서산) 공장', '디에스(영암) 공장', '글로리 화학 공장', 'NS 오토텍(송악) 공장',
  '유라엘텍(청원) 공장', '미래브이씨(김제) 공장', '여수 엑스포 주유소', '아나 EG(광주) 공장', '(주)영케미칼 공장',
  '영선동 다가구주택 신축공사', '주례 다세대주택', '주례 다세대주택', '통영 상수도사업소', '창동공영주차장 증축공사',
  '군북 기숙사 신축공사', '부산 글로벌 어린이집', '물금 숙박시설', '좌천동 주상복합', '물금 숙박시설',
  '물금 숙박시설', '진해구 용원동 근린생활시설 신축공사', '김해한솔병원 신관', '김해바른병원', '당리동 OK오병원',
  '대한수산 냉동공장', '토요애 유통센터', '하단 서호병원', '광안동 주상복합', '연산동 서호병원 신축공사',
  '대연동 근린생활시설', '장전동 지온병원', '장전동 에스원메디컬 신축공사', '에스쇼핑센터 및 요양병원 신축공사', '수안동 마더즈병원 신축공사',
  '외동 한양빌 아파트 신축공사', '서동 창고 및 근린생활시설 신축공사', '구포동 주차장 신축공사', '내동 타운하우스 신축공사', '서동메디컬센터 신축공사',
  '화정초 작은학교살리기 커뮤니티시설', '서김해일반산업단지 공장 신축공사', '영남냉장(주) 아이스크림공장 신축공사', '덕천동 금락메디컬빌딩 신축공사', '하이코스 연구소 신축공사',
  '사상교회 비전관 신축공사',
];

export const PARTNERS: Partner[] = [
  {
    slug: 'hiwon',
    name: '하이원종합건설㈜',
    nameEn: 'HIGH-ONE CONSTRUCTION CO., LTD.',
    logo: `${H}/logo.png`,
    field: '종합건설 · 건축공사업',
    slogan: '고객감동을 실현하는 기업',
    summary:
      '2001년 건축공사업 등록 이후 공장·병원·주상복합·근린생활시설·공공시설까지 100건이 넘는 건축 공사를 수행해 온 김해 소재 종합건설사입니다. 미남건축디자인과 협력해 신축·증축 등 건축공사를 함께 진행합니다.',
    overview: [
      { label: '상호', value: '하이원종합건설 주식회사' },
      { label: '대표이사', value: '이길호' },
      { label: '공사업종', value: '건축공사업' },
      { label: '건설업 등록', value: '2001. 6. 15' },
      { label: '자본금', value: '5억 원' },
      { label: '시공능력평가액', value: '234억 2,400만 원' },
      { label: '시공능력 순위', value: '건축공사업 경남 4위 · 김해 2위 (2022)' },
      { label: '소재지', value: '경남 김해시 서김해산단안길 66, 3층 301호 (풍유동, 하이원빌딩)' },
    ],
    history: [
      { year: '2001', items: ['회사 설립', '건설업(건축공사업) 등록'] },
      { year: '2011', items: ['상호 변경 — 하이원종합건설㈜', '본사 김해 이전'] },
      { year: '2014', items: ['이길호 대표이사 취임'] },
      { year: '2021', items: ['시공능력평가 건축공사업 경남 3위 · 김해 2위'] },
      { year: '2022', items: ['본사 이전 — 김해 서김해산단 하이원빌딩', '시공능력평가 건축공사업 경남 4위 · 김해 2위'] },
    ],
    mottos: ['나의 행동이 올바른가', '내가 주인이 맞는가', '고객의 성공에 헌신하라'],
    mind: [
      { title: '고객제일주의', desc: '창조적이며 동선을 고려한 실용적이고 철저한 시공으로 고객의 이익을 실현합니다.' },
      { title: '합리적인 시공', desc: '작은 것 하나도 놓치지 않는 섬세함과 불합리한 비용 제거로 책임 시공을 약속합니다.' },
      { title: '가치창조', desc: '축적된 경험을 바탕으로 기본에 충실하며, 오래 남을 완벽한 시공을 지향합니다.' },
    ],
    organization: ['대표이사 · 감사', '전무이사 · 상무이사', '건축부 (공무팀 · 시공팀 · 설계팀)', '토목부 (시공/장비)', '관리부 (업무 · 경리 · 공무기획팀 · A/S팀)'],
    licenses: [{ name: '건설업(건축공사업)', no: '제01-0828호', issued: '2001. 6. 15 등록' }],
    staff: {
      total: 18,
      detail: '건축·토목·기계·안전관리·조경 분야 건설기술인 — 특급 7 · 고급 5 · 중급 2 · 초급 8 (복수 자격 포함)',
      list: [
      { name: '이○호', joined: '2014.01', grade: '건축 초급' },
      { name: '윤○환', joined: '2015.07', grade: '건축 중급 · 기계 초급' },
      { name: '이○호', joined: '2015.10', grade: '건축 특급 · 토목 초급' },
      { name: '최○구', joined: '2017.04', grade: '건축 고급' },
      { name: '곽○주', joined: '2018.07', grade: '안전관리 초급 · 토목 특급' },
      { name: '이○현', joined: '2020.01', grade: '건축 초급' },
      { name: '전○주', joined: '2020.05', grade: '건축 특급' },
      { name: '김○진', joined: '2022.02', grade: '건축 고급' },
      { name: '박○철', joined: '2022.06', grade: '건축 고급 · 안전관리 초급' },
      { name: '박○웅', joined: '2022.06', grade: '안전관리 고급' },
      { name: '유○만', joined: '2022.07', grade: '건축 고급' },
      { name: '주○정', joined: '2022.10', grade: '건축 초급' },
      { name: '김○선', joined: '2023.05', grade: '조경 초급' },
      { name: '신○범', joined: '2023.09', grade: '건축 특급' },
      { name: '안○준', joined: '2024.11', grade: '건축 중급 · 안전관리 초급' },
      { name: '유○종', joined: '2024.11', grade: '건축 특급 · 안전관리 초급' },
      { name: '이○경', joined: '2024.12', grade: '건축 특급' },
      { name: '남○성', joined: '2025.02', grade: '건축 특급' },
      ],
    },
    records: {
      total: '2006년 ~ 2026년 총 114건',
      highlights: [
        '병원 — 김해한솔병원 신관·본관 증축, 김해바른병원, 하단·연산동 서호병원, 장전동 지온병원, 수안동 마더즈병원',
        '공장·산업시설 — 영남냉장 아이스크림공장, 서김해일반산업단지 공장, 대한수산 냉동공장, 영케미칼 공장',
        '주거·복합 — 광안동·좌천동 주상복합, 외동 한양빌 아파트, 내동 타운하우스, 남천동 도시형생활주택',
        '공공·교육 — 통영 상수도사업소, 창동공영주차장 증축, 화정초 작은학교살리기 커뮤니티시설, 부산 글로벌 어린이집',
        '근린·업무 — 덕천동 금락메디컬빌딩, 하이코스 연구소, 서동메디컬센터, 사상교회 비전관',
      ],
    },
    certificates: [
      { src: `${H}/cert-business.webp`, title: '사업자등록증' },
      { src: `${H}/cert-construction.webp`, title: '건설업등록증' },
    ],
    photos: HIWON_CAPTIONS.map((caption, i) => ({
      src: `${H}/works/${String(i + 1).padStart(2, '0')}.webp`,
      caption,
      render: RENDERS.has(i + 1),
    })),
    contact: { tel: '055-312-2185', fax: '055-312-2184', address: '경남 김해시 서김해산단안길 66, 3층 301호' },
  },
  {
    slug: 'smc',
    name: '㈜에스엠씨',
    nameEn: 'SMC CONSTRUCTION',
    logo: '/images/partners/smc/logo.png',
    field: '전기 · 정보통신 · 소방 전문시공',
    slogan: 'Think tomorrow and Do it now',
    summary:
      '2002년 설립 이후 부산·경남을 중심으로 정보통신·전기·소방시설 공사를 수행해 온 전문 시공사입니다. 아파트·학교·관공서·병원·공장의 통신·전기·소방 설비와 전기차 충전기 설치를 맡아 미남건축디자인과 함께합니다.',
    overview: [
      { label: '상호', value: '주식회사 에스엠씨' },
      { label: '대표이사', value: '문성배' },
      { label: '설립', value: '2002. 12' },
      { label: '공사업종', value: '전기공사업 · 정보통신공사업 · 전문소방시설공사업' },
      { label: '자본금', value: '4억 원' },
      { label: '시공능력평가액', value: '정보통신 88억 2,430만 원 · 소방 39억 8,190만 원 · 전기 24억 3,486만 원 (2026)' },
      { label: '소재지', value: '부산 동구 수정중로11번길 29, 2층 (수정동)' },
    ],
    history: [
      { year: '2002', items: ['㈜에스엠씨정보통신 법인 설립'] },
      { year: '2006', items: ['정보통신공사업 등록'] },
      { year: '2009', items: ['CJ헬로비전 Best Partner상 수상 (2011년 재수상)'] },
      { year: '2013', items: ['자본금 증자 — 2억 5천만 원 → 4억 원'] },
      { year: '2018', items: ['에스엠씨이앤아이티㈜로 상호 변경', '전기공사업 등록', '전문 소방시설공사업 등록'] },
      { year: '2024', items: ['상호 변경 — 주식회사 에스엠씨', '본사 이전 — 부산 동구 수정동'] },
      { year: '2026', items: ['LG헬로비전 · 경동건설㈜ · ㈜한화에스테이트 · ㈜우성종합건설 · 혜우이엔씨 협력업체'] },
    ],
    mottos: ['도전 Challenge', '최고 Best', '신뢰 Confidence'],
    mind: [
      { title: '브랜드파워 강화', desc: '20여 년간 쌓아온 내실을 바탕으로 전기·정보통신·소방설비 분야의 브랜드 파워를 강화합니다.' },
      { title: '신 수익사업 발굴', desc: '전기·정보통신·소방 기술력을 바탕으로 전기차 충전 등 새로운 사업을 발굴하고 안착시킵니다.' },
      { title: '품질제일주의', desc: '끊임없는 품질 혁신과 완벽한 시공으로 신뢰받는 회사를 만들어 갑니다.' },
    ],
    organization: ['대표이사', '경영지원부 (세무 · 회계 · 자금)', '관리부 (총무 · 입찰 · 발주 · 계약)', '공사부 (전기 · 통신 · 소방 · 공무)', '기술개발부 (설계 · 개발)', '영업부 (LG헬로비전 · 건설 · 모바일 · 전기차 충전기 · 신사업)'],
    licenses: [
      { name: '전기공사업', no: '제01858호', issued: '부산광역시' },
      { name: '정보통신공사업', no: '제510073호', issued: '부산광역시' },
      { name: '전문소방시설공사업', no: '제2018-02-00461호', issued: '부산광역시' },
      { name: '소프트웨어사업자', no: '제B17-143703호', issued: '한국소프트웨어산업협회' },
      { name: 'ISO 9001:2015 품질경영시스템', no: 'NTQ-3690' },
      { name: '특허 — 우선 순위에 의한 전기 자동차 충전 시스템', no: '제10-2640933호' },
    ],
    records: {
      total: '2006년 ~ 2026년 총 126건',
      highlights: [
        '정보통신 — 아파트 구내통신(SK뷰·벽산블루밍·대우마리나), 학교·관공서 통신망, CCTV·방범 시스템, 현대중공업 망분리',
        '전기·소방 — 부전동 메디칼빌딩·천호하이테크 공장 전기·통신·소방 일괄, 하단 정우빌딩·재난안전산업지원센터 소방',
        '공공·교육 — 한국소방안전원 부산지부, 금정구 장애인복지관, 부산폴리텍대학, 동의대학교, 수남·서곡초등학교',
        '신재생·전기차 — 해남 솔라시도 태양광 ESS 네트워크, 아파트·상가 전기차 충전기 설치',
      ],
    },
    photos: [
      { src: '/images/partners/smc/works/01.webp', caption: '전기차 충전기 설치공사 (급속·완속)' },
      { src: '/images/partners/smc/works/02.webp', caption: '아파트 지하주차장 전기차 충전기 설치' },
      { src: '/images/partners/smc/works/03.webp', caption: '외국인전용카지노 서베일런스시스템 구축공사 (부산 부산진구 · 2006)' },
      { src: '/images/partners/smc/works/04.webp', caption: '삼랑진 발전처 본관 환경개선 통신공사 (경남 밀양 · 2007)' },
      { src: '/images/partners/smc/works/05.webp', caption: '남항시장 아케이드 건립(2차) 통신공사 (부산 영도구 · 2013)' },
      { src: '/images/partners/smc/works/06.webp', caption: '김해시 방범용 CCTV 구축공사 (경남 김해 · 2014)' },
      { src: '/images/partners/smc/works/07.webp', caption: '금정구 장애인 복지관 건립 통신공사 (부산 금정구 · 2010)' },
      { src: '/images/partners/smc/works/08.webp', caption: '시민생활스포츠센터 정보통신공사 (대구 수성구 · 2016)' },
      { src: '/images/partners/smc/works/09.webp', caption: '현대중공업 특수선사업장 망분리 통신공사 (울산 동구 · 2017)' },
      { src: '/images/partners/smc/works/10.webp', caption: '생물안전 3등급 연구시설 설치 통신공사 (경남 진주 · 2017)' },
      { src: '/images/partners/smc/works/11.webp', caption: '장전동 SK뷰아파트 통신공사 (부산 금정구 · 2010)' },
      { src: '/images/partners/smc/works/12.webp', caption: '우동 대우마리나3차 아파트 통신공사 (부산 해운대구 · 2011)' },
      { src: '/images/partners/smc/works/13.webp', caption: '장전동 벽산블루밍아파트 통신공사 (부산 금정구 · 2012)' },
      { src: '/images/partners/smc/works/14.webp', caption: '동일파크스위트 Giga인터넷 통신공사 (부산 부산진구 · 2014)' },
      { src: '/images/partners/smc/works/15.webp', caption: '승학어린이집 신축 통신공사 (부산 사하구 · 2016)' },
      { src: '/images/partners/smc/works/16.webp', caption: '수남초등학교 교사증축 통신공사 (경남 김해 · 2014)' },
      { src: '/images/partners/smc/works/17.webp', caption: '하동군청소년수련원 증축·리모델링 통신공사 (경남 하동 · 2015)' },
      { src: '/images/partners/smc/works/18.webp', caption: '동의대학교 건윤관 리모델링 통신공사 (부산 부산진구 · 2017)' },
      { src: '/images/partners/smc/works/19.webp', caption: '한국소방안전원 부산지부 청사 신축 통신공사 (부산 금정구 · 2019)' },
      { src: '/images/partners/smc/works/20.webp', caption: '한양 솔라시도 태양광 ESS 네트워크 구축공사 (전남 해남 · 2019)', render: true },
      { src: '/images/partners/smc/works/21.webp', caption: '부전동 메디칼빌딩 신축 전기·통신·소방공사 (부산 부산진구 · 2020)' },
      { src: '/images/partners/smc/works/22.webp', caption: '부산폴리텍대학 학생회관 신축 통신공사 (부산 북구 · 2022)' },
      { src: '/images/partners/smc/works/23.webp', caption: '천호하이테크 공장 신축 전기·통신·소방공사 (부산 강서구 · 2023)' },
      { src: '/images/partners/smc/works/24.webp', caption: '서곡초등학교 통신공사 (부산 금정구 · 2023)' },
      { src: '/images/partners/smc/works/25.webp', caption: '하단 정우빌딩 소방공사 (부산 사하구 · 2023)' },
      { src: '/images/partners/smc/works/26.webp', caption: '재난안전산업지원센터 소방공사 (부산 동래구 · 2023)' },
    ],
    contact: { tel: '051-461-0388', fax: '051-461-0387', address: '부산 동구 수정중로11번길 29, 2층' },
  },
];

export const getPartner = (slug: string) => PARTNERS.find((p) => p.slug === slug);

/** 사업분야(건축공사) 페이지에 보여줄 협력사 시공 사진 (실제 사진 우선) */
export const partnerShowcase = (n = 9) =>
  PARTNERS.flatMap((p) => (p.photos || []).filter((ph) => !ph.render).map((ph) => ({ ...ph, partner: p.name, slug: p.slug }))).slice(0, n);
