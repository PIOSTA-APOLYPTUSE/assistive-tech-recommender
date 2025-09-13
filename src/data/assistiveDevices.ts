export interface AssistiveDevice {
  id: number;
  name: string;
  category: string;
  price: string;
  priceRange: 'free' | 'low' | 'medium' | 'high';
  rating: number;
  description: string;
  detailedDescription: string;
  features: string[];
  manufacturer?: string;
  website?: string;
  benefits: string[];
  targetUsers: string[];
  installation: string;
  support: string;
  imageUrl?: string;
}

export const disabilityTypes = [
  {
    id: "visual",
    name: "시각장애",
    description: "시력이나 시야에 제한이 있는 학생",
    icon: "👁️",
    color: "blue"
  },
  {
    id: "hearing",
    name: "청각장애",
    description: "청력에 제한이 있는 학생",
    icon: "👂",
    color: "green"
  },
  {
    id: "motor",
    name: "지체장애",
    description: "신체 움직임에 제한이 있는 학생",
    icon: "🦾",
    color: "purple"
  },
  {
    id: "cognitive",
    name: "지적장애",
    description: "인지능력에 제한이 있는 학생",
    icon: "🧠",
    color: "orange"
  },
  {
    id: "learning",
    name: "학습장애",
    description: "특정 학습영역에 어려움이 있는 학생",
    icon: "📚",
    color: "red"
  },
  {
    id: "autism",
    name: "자폐스펙트럼",
    description: "사회적 상호작용과 의사소통에 어려움이 있는 학생",
    icon: "🧩",
    color: "indigo"
  }
];

export const assistiveDevices: AssistiveDevice[] = [
  // 시각장애 관련 기기
  {
    id: 1,
    name: "스크린 리더 소프트웨어 (NVDA)",
    category: "visual",
    price: "무료",
    priceRange: "free",
    rating: 4.8,
    description: "화면의 텍스트를 음성으로 읽어주는 무료 소프트웨어",
    detailedDescription: "NVDA(NonVisual Desktop Access)는 시각장애인을 위한 무료 오픈소스 스크린 리더입니다. Windows 운영체제에서 작동하며, 웹 브라우저, 문서 편집기, 이메일 프로그램 등 다양한 애플리케이션과 호환됩니다.",
    features: ["음성 출력", "점자 디스플레이 지원", "단축키 지원", "80개 이상 언어 지원"],
    manufacturer: "NV Access",
    website: "https://www.nvaccess.org/",
    benefits: ["완전 무료", "정기 업데이트", "활발한 커뮤니티 지원", "다양한 음성 엔진 지원"],
    targetUsers: ["전맹 학생", "저시력 학생", "학습장애가 있는 학생"],
    installation: "웹사이트에서 다운로드 후 설치",
    support: "온라인 매뉴얼, 사용자 커뮤니티"
  },
  {
    id: 2,
    name: "확대 소프트웨어 (ZoomText)",
    category: "visual",
    price: "40-80만원",
    priceRange: "medium",
    rating: 4.6,
    description: "화면을 최대 60배까지 확대하여 보여주는 전문 소프트웨어",
    detailedDescription: "ZoomText는 저시력 사용자를 위한 화면 확대 및 음성 지원 소프트웨어입니다. 고화질 확대, 색상 조정, 포인터 강화 등 다양한 시각적 보조 기능을 제공합니다.",
    features: ["최대 60배 확대", "색상 및 대비 조정", "포커스 추적", "음성 지원", "읽기 도구"],
    manufacturer: "Freedom Scientific",
    website: "https://www.freedomscientific.com/",
    benefits: ["고화질 확대", "다양한 시각적 개선 옵션", "음성 기능 통합", "Office 완벽 호환"],
    targetUsers: ["저시력 학생", "난독증 학생", "인지장애 학생"],
    installation: "정품 구매 후 라이선스 설치",
    support: "기술 지원 서비스, 교육 프로그램"
  },
  {
    id: 3,
    name: "점자 디스플레이",
    category: "visual",
    price: "200-500만원",
    priceRange: "high",
    rating: 4.7,
    description: "화면의 텍스트를 점자로 출력하는 촉각 장치",
    detailedDescription: "점자 디스플레이는 컴퓨터 화면의 텍스트를 실시간으로 점자로 변환하여 보여주는 장치입니다. 스크린 리더와 연동하여 시각장애인이 컴퓨터를 더욱 정확하게 사용할 수 있게 도와줍니다.",
    features: ["실시간 점자 변환", "스크린 리더 연동", "40-80셀 다양한 크기", "USB/블루투스 연결"],
    manufacturer: "HIMS, Freedom Scientific 등",
    benefits: ["정확한 텍스트 확인", "조용한 사용", "수학/과학 기호 지원", "휴대 가능"],
    targetUsers: ["전맹 학생", "점자 사용자", "수학/과학 전공 학생"],
    installation: "USB 연결 후 드라이버 설치",
    support: "전문 점자 교육, A/S 서비스"
  },

  // 청각장애 관련 기기
  {
    id: 4,
    name: "FM 시스템",
    category: "hearing",
    price: "50-150만원",
    priceRange: "high",
    rating: 4.7,
    description: "교사의 음성을 직접 보청기나 인공와우로 전달하는 무선 시스템",
    detailedDescription: "FM 시스템은 교사가 착용한 송신기에서 학생의 수신기로 음성을 직접 전달하여, 교실의 잡음을 줄이고 명확한 소리를 들을 수 있게 해주는 시스템입니다.",
    features: ["무선 전송", "잡음 감소", "긴 배터리 수명", "다중 채널", "보청기 호환"],
    manufacturer: "Phonak, Oticon 등",
    benefits: ["명확한 음성 전달", "거리 제약 없음", "배경소음 차단", "집중력 향상"],
    targetUsers: ["청각장애 학생", "보청기 사용자", "인공와우 사용자"],
    installation: "전문 청능사 상담 및 설정",
    support: "청각전문가 지원, 정기 점검"
  },
  {
    id: 5,
    name: "음성 증폭기",
    category: "hearing",
    price: "10-50만원",
    priceRange: "medium",
    rating: 4.5,
    description: "주변 소리를 증폭하여 들려주는 휴대용 장치",
    detailedDescription: "개인용 음성 증폭기는 경도에서 중도의 청력 손실이 있는 학생들이 일상생활에서 소리를 더 잘 들을 수 있도록 도와주는 장치입니다.",
    features: ["휴대용 디자인", "조절 가능한 볼륨", "이어폰 호환", "충전식 배터리", "노이즈 필터"],
    benefits: ["즉시 사용 가능", "저렴한 비용", "처방전 불필요", "다양한 환경 적용"],
    targetUsers: ["경도 청력손실 학생", "일시적 청력 문제", "보청기 대안 필요자"],
    installation: "구매 후 즉시 사용",
    support: "사용 설명서, 고객 서비스"
  },
  {
    id: 6,
    name: "진동 알람 시계",
    category: "hearing",
    price: "5-15만원",
    priceRange: "low",
    rating: 4.4,
    description: "강한 진동과 깜빡이는 불빛으로 알림을 주는 시계",
    detailedDescription: "청각장애 학생들이 시간을 정확히 인지하고 중요한 일정을 놓치지 않도록 도와주는 특수 알람 시계입니다.",
    features: ["강력한 진동", "깜빡이는 LED", "다중 알람", "대형 디스플레이", "휴대용"],
    benefits: ["확실한 기상", "일정 관리", "시간 인식 향상", "독립성 증진"],
    targetUsers: ["청각장애 학생", "숙면이 필요한 학생", "시간 관리가 어려운 학생"],
    installation: "배터리 삽입 후 즉시 사용",
    support: "제품 설명서"
  },

  // 지체장애 관련 기기
  {
    id: 7,
    name: "특수 키보드 (BigKeys)",
    category: "motor",
    price: "20-100만원",
    priceRange: "medium",
    rating: 4.4,
    description: "큰 키와 높은 대비로 타이핑이 어려운 학생을 위한 키보드",
    detailedDescription: "손목이나 손가락 움직임이 제한된 학생들을 위해 설계된 특수 키보드로, 큰 키 크기와 다양한 접근성 기능을 제공합니다.",
    features: ["큰 키 크기", "높은 색상 대비", "압력 조절", "한손 사용 지원", "키가드 옵션"],
    benefits: ["타이핑 정확도 향상", "피로도 감소", "학습 효과 증대", "자신감 향상"],
    targetUsers: ["지체장애 학생", "시각장애 학생", "인지장애 학생", "고령 사용자"],
    installation: "USB 연결 후 즉시 사용",
    support: "사용자 매뉴얼, 기술 지원"
  },
  {
    id: 8,
    name: "음성 인식 소프트웨어 (Dragon)",
    category: "motor",
    price: "30-80만원",
    priceRange: "medium",
    rating: 4.3,
    description: "음성으로 컴퓨터를 조작하고 문서를 작성할 수 있는 소프트웨어",
    detailedDescription: "Dragon은 고급 음성 인식 기술을 사용하여 음성을 텍스트로 변환하고, 음성 명령으로 컴퓨터를 제어할 수 있는 전문 소프트웨어입니다.",
    features: ["99% 정확도", "다국어 지원", "명령어 학습", "사용자 정의", "빠른 입력"],
    benefits: ["키보드 타이핑 대체", "높은 생산성", "반복성 손상 예방", "자연스러운 작업"],
    targetUsers: ["지체장애 학생", "반복성 손상 환자", "타이핑 어려움", "음성 선호자"],
    installation: "소프트웨어 설치 후 음성 훈련",
    support: "사용자 교육, 기술 지원"
  },
  {
    id: 9,
    name: "트랙볼 마우스",
    category: "motor",
    price: "10-30만원",
    priceRange: "low",
    rating: 4.2,
    description: "손목 움직임 없이 볼을 굴려서 사용하는 마우스",
    detailedDescription: "기존 마우스 사용이 어려운 학생들을 위한 대안적 포인팅 장치로, 손목을 고정한 채 볼만 굴려서 커서를 움직일 수 있습니다.",
    features: ["정밀한 제어", "손목 고정", "큰 버튼", "무선 연결", "인체공학적 설계"],
    benefits: ["손목 부담 감소", "정확한 클릭", "장시간 사용 가능", "피로도 낮음"],
    targetUsers: ["지체장애 학생", "손목 문제", "정밀 작업 필요", "마우스 사용 어려움"],
    installation: "USB 또는 블루투스 연결",
    support: "제품 매뉴얼"
  },

  // 인지/학습장애 관련 기기
  {
    id: 10,
    name: "읽기 지원 소프트웨어 (Read&Write)",
    category: "learning",
    price: "20-40만원",
    priceRange: "medium",
    rating: 4.6,
    description: "난독증과 읽기 어려움이 있는 학생을 위한 종합 지원 소프트웨어",
    detailedDescription: "Read&Write는 읽기, 쓰기, 학습에 어려움이 있는 학생들을 위한 포괄적인 지원 소프트웨어로, 텍스트 음성 변환, 맞춤법 검사, 단어 예측 등 다양한 기능을 제공합니다.",
    features: ["텍스트 음성 변환", "단어 예측", "맞춤법 검사", "사전 기능", "하이라이트 도구"],
    benefits: ["읽기 속도 향상", "이해력 증진", "쓰기 지원", "학습 자신감 향상"],
    targetUsers: ["난독증 학생", "학습장애 학생", "영어 학습자", "읽기 어려움"],
    installation: "라이선스 구매 후 설치",
    support: "교육 프로그램, 온라인 지원"
  },
  {
    id: 11,
    name: "집중력 향상 앱 (Focus)",
    category: "cognitive",
    price: "무료-5만원",
    priceRange: "free",
    rating: 4.3,
    description: "ADHD나 집중력 문제가 있는 학생을 위한 모바일 앱",
    detailedDescription: "집중력과 주의력에 어려움이 있는 학생들을 위해 개발된 모바일 애플리케이션으로, 타이머, 알림, 보상 시스템 등을 통해 학습 습관을 개선합니다.",
    features: ["포모도로 타이머", "진행 추적", "보상 시스템", "알림 기능", "통계 분석"],
    benefits: ["집중 시간 증가", "학습 습관 형성", "자기 관리 능력", "동기 부여"],
    targetUsers: ["ADHD 학생", "집중력 부족", "시간 관리 어려움", "학습 습관 개선"],
    installation: "앱스토어에서 다운로드",
    support: "앱 내 도움말, 온라인 가이드"
  },
  {
    id: 12,
    name: "스케줄 관리 도구",
    category: "autism",
    price: "무료-10만원",
    priceRange: "free",
    rating: 4.5,
    description: "자폐스펙트럼 학생을 위한 시각적 스케줄 관리 앱",
    detailedDescription: "자폐스펙트럼 장애가 있는 학생들이 일상 루틴과 학습 계획을 시각적으로 이해하고 관리할 수 있도록 도와주는 도구입니다.",
    features: ["시각적 스케줄", "사진 지원", "알림 기능", "진행 체크", "사용자 정의"],
    benefits: ["루틴 형성", "불안감 감소", "독립성 향상", "예측 가능성"],
    targetUsers: ["자폐스펙트럼 학생", "인지장애 학생", "루틴이 필요한 학생"],
    installation: "모바일 앱 다운로드",
    support: "사용 가이드, 부모/교사 교육"
  }
];

export const priceRanges = [
  { id: "free", name: "무료", min: 0, max: 0 },
  { id: "low", name: "30만원 이하", min: 1, max: 300000 },
  { id: "medium", name: "30-100만원", min: 300001, max: 1000000 },
  { id: "high", name: "100만원 이상", min: 1000001, max: Infinity }
];

export function getDevicesByCategory(category: string): AssistiveDevice[] {
  return assistiveDevices.filter(device => device.category === category);
}

export function searchDevices(query: string): AssistiveDevice[] {
  const lowercaseQuery = query.toLowerCase();
  return assistiveDevices.filter(device =>
    device.name.toLowerCase().includes(lowercaseQuery) ||
    device.description.toLowerCase().includes(lowercaseQuery) ||
    device.features.some(feature => feature.toLowerCase().includes(lowercaseQuery))
  );
}

export function filterDevicesByPrice(priceRange: string): AssistiveDevice[] {
  return assistiveDevices.filter(device => device.priceRange === priceRange);
}