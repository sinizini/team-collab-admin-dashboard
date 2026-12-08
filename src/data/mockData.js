// ---------------------------------------------
// 관리자 계정 (실제 로그인 인증에 사용)
// ---------------------------------------------
export const ADMIN_ACCOUNT = {
  username: "admin",
  password: "demo1234!",
};

// ---------------------------------------------
// 유저 로그인 이력 목업 생성 (결정론적 생성, id를 seed로 사용)
// ---------------------------------------------
function genLoginHistory(seed) {
  const history = [];
  const anchor = new Date(2026, 6, 12); // 2026-07-12
  for (let i = 0; i < 12; i++) {
    const d = new Date(anchor);
    d.setDate(d.getDate() - i * 2);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const hour = String((seed * 3 + i * 5) % 24).padStart(2, "0");
    const min = String((seed * 7 + i * 11) % 60).padStart(2, "0");
    const ip = `121.${(seed * 3 + i) % 255}.${(seed * 5 + i * 2) % 255}.${(seed * 7 + i * 3) % 255}`;
    history.push({ date, time: `${hour}:${min}`, ip });
  }
  return history;
}

// ---------------------------------------------
// 회원
// ---------------------------------------------
export const USERS = [
  { id: 1, name: "김다현", nickname: "다현", username: "dahyun.kim", email: "dahyun.kim@example.com", joined: "2026-01-05", status: "active", loginHistory: genLoginHistory(1) },
  { id: 2, name: "이서준", nickname: "서준", username: "seojun.lee", email: "seojun.lee@example.com", joined: "2026-01-08", status: "active", loginHistory: genLoginHistory(2) },
  { id: 3, name: "박지민", nickname: "지민", username: "jimin.park", email: "jimin.park@example.com", joined: "2026-01-10", status: "active", loginHistory: genLoginHistory(3) },
  { id: 4, name: "최민서", nickname: "민서", username: "minseo.choi", email: "minseo.choi@example.com", joined: "2026-01-12", status: "active", loginHistory: genLoginHistory(4) },
  { id: 5, name: "이도현", nickname: "도현", username: "dohyun.lee", email: "dohyun.lee@example.com", joined: "2026-01-15", status: "active", loginHistory: genLoginHistory(5) },
  { id: 6, name: "정하윤", nickname: "하윤", username: "hayoon.jung", email: "hayoon.jung@example.com", joined: "2026-01-20", status: "active", loginHistory: genLoginHistory(6) },
  { id: 7, name: "윤서연", nickname: "서연", username: "seoyeon.yoon", email: "seoyeon.yoon@example.com", joined: "2026-02-01", status: "active", loginHistory: genLoginHistory(7) },
  { id: 8, name: "조은우", nickname: "은우", username: "eunwoo.jo", email: "eunwoo.jo@example.com", joined: "2026-02-03", status: "suspended", loginHistory: genLoginHistory(8) },
  { id: 9, name: "장하은", nickname: "하은", username: "haeun.jang", email: "haeun.jang@example.com", joined: "2026-02-05", status: "active", loginHistory: genLoginHistory(9) },
  { id: 10, name: "임도윤", nickname: "도윤", username: "doyoon.lim", email: "doyoon.lim@example.com", joined: "2026-02-10", status: "active", loginHistory: genLoginHistory(10) },
  { id: 11, name: "한지호", nickname: "지호", username: "jiho.han", email: "jiho.han@example.com", joined: "2026-02-14", status: "active", loginHistory: genLoginHistory(11) },
  { id: 12, name: "오수아", nickname: "수아", username: "sua.oh", email: "sua.oh@example.com", joined: "2026-02-18", status: "suspended", loginHistory: genLoginHistory(12) },
  { id: 13, name: "신유진", nickname: "유진", username: "yujin.shin", email: "yujin.shin@example.com", joined: "2026-03-01", status: "active", loginHistory: genLoginHistory(13) },
  { id: 14, name: "배건우", nickname: "건우", username: "gunwoo.bae", email: "gunwoo.bae@example.com", joined: "2026-03-05", status: "active", loginHistory: genLoginHistory(14) },
  { id: 15, name: "권나윤", nickname: "나윤", username: "nayoon.kwon", email: "nayoon.kwon@example.com", joined: "2026-03-10", status: "suspended", loginHistory: genLoginHistory(15) },
];

// ---------------------------------------------
// 프로젝트 (+ 태스크 + 팀원 + 첨부 자료)
// 진행률(progress)은 저장하지 않고, 태스크 완료 개수 기반으로 항상 자동 계산합니다.
// ---------------------------------------------
export const PROJECTS = [
  {
    id: 1,
    name: "AI 에이전트 인터페이스 고도화",
    leader: "김다현",
    priority: "high",
    status: "on",
    deadline: "D-12",
    members: [1, 2, 3, 4],
    materials: [1, 2, 3],
    tasks: [
      { id: 101, title: "요구사항 정의", assignee: 1, dueDate: "2026-06-10", status: "done" },
      { id: 102, title: "화면 설계 (와이어프레임)", assignee: 3, dueDate: "2026-06-20", status: "done" },
      { id: 103, title: "API 설계", assignee: 2, dueDate: "2026-06-28", status: "done" },
      { id: 104, title: "프론트엔드 개발", assignee: 1, dueDate: "2026-07-25", status: "in_progress" },
      { id: 105, title: "백엔드 개발", assignee: 4, dueDate: "2026-07-28", status: "in_progress" },
      { id: 106, title: "QA 테스트", assignee: 2, dueDate: "2026-08-05", status: "todo" },
    ],
  },
  {
    id: 2,
    name: "엔터프라이즈 통합 클라우드 브랜딩",
    leader: "이서준",
    priority: "medium",
    status: "on",
    deadline: "D-45",
    members: [2, 5, 6],
    materials: [4, 13],
    tasks: [
      { id: 201, title: "브랜드 컨셉 리서치", assignee: 5, dueDate: "2026-05-15", status: "done" },
      { id: 202, title: "로고 시안 제작", assignee: 6, dueDate: "2026-06-01", status: "done" },
      { id: 203, title: "가이드라인 문서화", assignee: 2, dueDate: "2026-07-20", status: "in_progress" },
      { id: 204, title: "웹사이트 반영", assignee: 5, dueDate: "2026-08-10", status: "todo" },
    ],
  },
  {
    id: 3,
    name: "레거시 마이그레이션",
    leader: "박지민",
    priority: "low",
    status: "done",
    deadline: "완료",
    members: [3, 7],
    materials: [5],
    tasks: [
      { id: 301, title: "데이터 이관 설계", assignee: 3, dueDate: "2026-04-10", status: "done" },
      { id: 302, title: "마이그레이션 스크립트 작성", assignee: 7, dueDate: "2026-04-20", status: "done" },
      { id: 303, title: "검증 및 테스트", assignee: 3, dueDate: "2026-04-28", status: "done" },
    ],
  },
  {
    id: 4,
    name: "사내 위키 리뉴얼",
    leader: "이도현",
    priority: "medium",
    status: "on",
    deadline: "D-20",
    members: [5, 8, 9],
    materials: [6],
    tasks: [
      { id: 401, title: "정보구조(IA) 설계", assignee: 9, dueDate: "2026-06-15", status: "done" },
      { id: 402, title: "디자인 시스템 정의", assignee: 5, dueDate: "2026-07-10", status: "in_progress" },
      { id: 403, title: "콘텐츠 마이그레이션", assignee: 8, dueDate: "2026-07-30", status: "todo" },
      { id: 404, title: "접근성 점검", assignee: 9, dueDate: "2026-08-05", status: "todo" },
    ],
  },
  {
    id: 5,
    name: "모바일 앱 리디자인",
    leader: "정하윤",
    priority: "high",
    status: "waiting",
    deadline: "D-60",
    members: [6, 10, 11],
    materials: [7, 8],
    tasks: [
      { id: 501, title: "리서치 및 벤치마킹", assignee: 10, dueDate: "2026-08-01", status: "todo" },
      { id: 502, title: "UX 플로우 설계", assignee: 6, dueDate: "2026-08-15", status: "todo" },
      { id: 503, title: "UI 시안 제작", assignee: 11, dueDate: "2026-08-25", status: "todo" },
    ],
  },
  {
    id: 6,
    name: "결제 시스템 고도화",
    leader: "한지호",
    priority: "high",
    status: "on",
    deadline: "D-8",
    members: [11, 12, 13],
    materials: [9, 14],
    tasks: [
      { id: 601, title: "결제 모듈 분석", assignee: 11, dueDate: "2026-06-25", status: "done" },
      { id: 602, title: "PG사 연동 테스트", assignee: 12, dueDate: "2026-07-05", status: "done" },
      { id: 603, title: "예외 처리 로직 개발", assignee: 13, dueDate: "2026-07-18", status: "in_progress" },
      { id: 604, title: "정산 리포트 개발", assignee: 11, dueDate: "2026-07-26", status: "todo" },
      { id: 605, title: "보안 점검", assignee: 12, dueDate: "2026-08-01", status: "todo" },
    ],
  },
  {
    id: 7,
    name: "사내 챗봇 도입",
    leader: "장하은",
    priority: "medium",
    status: "waiting",
    deadline: "D-30",
    members: [9, 14],
    materials: [10],
    tasks: [
      { id: 701, title: "시나리오 기획", assignee: 9, dueDate: "2026-07-10", status: "done" },
      { id: 702, title: "대화 흐름 설계", assignee: 14, dueDate: "2026-07-25", status: "todo" },
      { id: 703, title: "테스트 케이스 작성", assignee: 9, dueDate: "2026-08-05", status: "todo" },
    ],
  },
  {
    id: 8,
    name: "데이터 대시보드 구축",
    leader: "신유진",
    priority: "low",
    status: "done",
    deadline: "완료",
    members: [13, 15, 1],
    materials: [11, 12],
    tasks: [
      { id: 801, title: "데이터 수집 파이프라인", assignee: 13, dueDate: "2026-05-01", status: "done" },
      { id: 802, title: "대시보드 UI 구현", assignee: 15, dueDate: "2026-05-15", status: "done" },
      { id: 803, title: "성능 최적화", assignee: 1, dueDate: "2026-05-25", status: "done" },
    ],
  },
];

export const taskStatusLabel = { todo: "대기", in_progress: "진행중", done: "완료" };

// ---------------------------------------------
// 자료실 (버전 관리 지원)
// ---------------------------------------------
export const MATERIALS = [
  {
    id: 1,
    title: "API 명세서",
    project: "AI 에이전트 인터페이스 고도화",
    versions: [
      { version: 1, fileName: "API_명세서_v1.pdf", uploader: "이서준", date: "2026-06-15", content: "초기 API 명세 초안입니다.", previewType: "pdf", previewUrl: null },
      { version: 2, fileName: "API_명세서_v2.pdf", uploader: "이서준", date: "2026-06-25", content: "에러 코드 표를 추가했습니다.", previewType: "pdf", previewUrl: null },
      { version: 3, fileName: "API_명세서_v3.pdf", uploader: "김다현", date: "2026-07-03", content: "엔드포인트 및 요청/응답 스펙 최종본입니다.", previewType: "pdf", previewUrl: null },
    ],
  },
  {
    id: 2,
    title: "와이어프레임",
    project: "AI 에이전트 인터페이스 고도화",
    versions: [
      { version: 1, fileName: "와이어프레임_최종.fig", uploader: "박지민", date: "2026-07-02", content: "화면 설계 와이어프레임 최종본입니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 3,
    title: "DB 설계서",
    project: "AI 에이전트 인터페이스 고도화",
    versions: [
      { version: 1, fileName: "DB_설계서_v1.xlsx", uploader: "최민서", date: "2026-06-20", content: "초기 테이블 명세서입니다.", previewType: "other", previewUrl: null },
      { version: 2, fileName: "DB_설계서_v2.xlsx", uploader: "최민서", date: "2026-06-30", content: "전체 테이블 명세와 ERD를 정리했습니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 4,
    title: "브랜드 가이드",
    project: "엔터프라이즈 통합 클라우드 브랜딩",
    versions: [
      { version: 1, fileName: "브랜드가이드_v1.pdf", uploader: "이서준", date: "2026-07-04", content: "브랜드 가이드라인 초안입니다.", previewType: "pdf", previewUrl: null },
      { version: 2, fileName: "브랜드가이드_v2.pdf", uploader: "정하윤", date: "2026-07-10", content: "컬러 팔레트를 보강했습니다.", previewType: "pdf", previewUrl: null },
    ],
  },
  {
    id: 5,
    title: "마이그레이션 보고서",
    project: "레거시 마이그레이션",
    versions: [
      { version: 1, fileName: "마이그레이션_보고서.docx", uploader: "박지민", date: "2026-04-29", content: "마이그레이션 결과 보고서입니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 6,
    title: "위키 구조도",
    project: "사내 위키 리뉴얼",
    versions: [
      { version: 1, fileName: "위키_구조도_v1.png", uploader: "장하은", date: "2026-06-18", content: "초기 정보 구조도입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat6v1/640/420" },
      { version: 2, fileName: "위키_구조도_v2.png", uploader: "이도현", date: "2026-07-06", content: "사내 위키 리뉴얼 정보 구조도 최신본입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat6v2/640/420" },
    ],
  },
  {
    id: 7,
    title: "모바일 UI 시안",
    project: "모바일 앱 리디자인",
    versions: [
      { version: 1, fileName: "모바일_UI_시안_v1.png", uploader: "한지호", date: "2026-07-01", content: "1차 시안입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat7v1/640/420" },
      { version: 2, fileName: "모바일_UI_시안_v2.png", uploader: "정하윤", date: "2026-07-08", content: "피드백 반영 2차 시안입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat7v2/640/420" },
      { version: 3, fileName: "모바일_UI_시안_v3.png", uploader: "정하윤", date: "2026-07-12", content: "컬러 및 아이콘을 확정한 최종 시안입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat7v3/640/420" },
    ],
  },
  {
    id: 8,
    title: "리디자인 체크리스트",
    project: "모바일 앱 리디자인",
    versions: [
      { version: 1, fileName: "리디자인_체크리스트.xlsx", uploader: "임도윤", date: "2026-07-05", content: "리디자인 검토 항목 체크리스트입니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 9,
    title: "결제 플로우 다이어그램",
    project: "결제 시스템 고도화",
    versions: [
      { version: 1, fileName: "결제_플로우_다이어그램.png", uploader: "한지호", date: "2026-06-28", content: "결제 처리 플로우 다이어그램입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat9v1/640/420" },
    ],
  },
  {
    id: 10,
    title: "챗봇 시나리오",
    project: "사내 챗봇 도입",
    versions: [
      { version: 1, fileName: "챗봇_시나리오_v1.docx", uploader: "장하은", date: "2026-07-08", content: "1차 시나리오 초안입니다.", previewType: "other", previewUrl: null },
      { version: 2, fileName: "챗봇_시나리오_v2.docx", uploader: "장하은", date: "2026-07-11", content: "예외 케이스를 추가한 개정본입니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 11,
    title: "대시보드 와이어프레임",
    project: "데이터 대시보드 구축",
    versions: [
      { version: 1, fileName: "대시보드_와이어프레임.png", uploader: "신유진", date: "2026-04-20", content: "대시보드 초기 와이어프레임입니다.", previewType: "image", previewUrl: "https://picsum.photos/seed/mat11v1/640/420" },
    ],
  },
  {
    id: 12,
    title: "데이터 스키마",
    project: "데이터 대시보드 구축",
    versions: [
      { version: 1, fileName: "데이터_스키마_v1.xlsx", uploader: "신유진", date: "2026-04-22", content: "초기 스키마 정의서입니다.", previewType: "other", previewUrl: null },
      { version: 2, fileName: "데이터_스키마_v2.xlsx", uploader: "권나윤", date: "2026-05-02", content: "인덱스 및 관계를 보강한 최종본입니다.", previewType: "other", previewUrl: null },
    ],
  },
  {
    id: 13,
    title: "회의록 0705",
    project: "엔터프라이즈 통합 클라우드 브랜딩",
    versions: [
      { version: 1, fileName: "회의록_0705.pdf", uploader: "이서준", date: "2026-07-05", content: "7월 5일 브랜딩 회의록입니다.", previewType: "pdf", previewUrl: null },
    ],
  },
  {
    id: 14,
    title: "QA 체크리스트",
    project: "결제 시스템 고도화",
    versions: [
      { version: 1, fileName: "QA_체크리스트.xlsx", uploader: "오수아", date: "2026-07-09", content: "결제 시스템 QA 점검표입니다.", previewType: "other", previewUrl: null },
    ],
  },
];

// ---------------------------------------------
// 문의사항 (카테고리: 1:1문의 / 프로젝트)
// ---------------------------------------------
export const INQUIRIES = [
  { id: 1, title: "파일 업로드 용량 제한 문의", author: "김다현", category: "1:1문의", status: "answered", date: "2026-07-02", content: "안녕하세요, 문의드립니다.\n파일 업로드 용량 제한이 어떻게 되는지 확인 부탁드립니다.\n감사합니다." },
  { id: 2, title: "권한 변경 요청", author: "이서준", category: "1:1문의", status: "pending", date: "2026-07-06", content: "안녕하세요, 문의드립니다.\n프로젝트 팀장 권한 변경이 필요합니다. 확인 부탁드립니다.\n감사합니다." },
  { id: 3, title: "AI 에이전트 인터페이스 고도화 - 일정 문의", author: "박지민", category: "프로젝트", status: "answered", date: "2026-06-28", content: "해당 프로젝트 마감 일정 조정이 가능한지 문의드립니다." },
  { id: 4, title: "비밀번호 재설정이 안돼요", author: "최민서", category: "1:1문의", status: "pending", date: "2026-07-08", content: "비밀번호 재설정 메일이 오지 않습니다. 확인 부탁드립니다." },
  { id: 5, title: "엔터프라이즈 브랜딩 - 자료 접근 문의", author: "이도현", category: "프로젝트", status: "pending", date: "2026-07-09", content: "브랜드 가이드 자료실 접근 권한이 없다고 나옵니다." },
  { id: 6, title: "닉네임 변경 문의", author: "정하윤", category: "1:1문의", status: "answered", date: "2026-06-30", content: "닉네임을 변경하고 싶은데 방법을 알 수 없어 문의드립니다." },
  { id: 7, title: "사내 위키 리뉴얼 - 참여 요청", author: "윤서연", category: "프로젝트", status: "pending", date: "2026-07-10", content: "사내 위키 리뉴얼 프로젝트에 참여하고 싶습니다." },
  { id: 8, title: "이메일 알림이 오지 않습니다", author: "조은우", category: "1:1문의", status: "pending", date: "2026-07-11", content: "문의 답변 알림 이메일이 오지 않고 있습니다." },
  { id: 9, title: "모바일 리디자인 - 디자인 시안 관련", author: "장하은", category: "프로젝트", status: "answered", date: "2026-07-01", content: "모바일 앱 리디자인 시안 관련 피드백 드립니다." },
  { id: 10, title: "계정 정지 사유 문의", author: "임도윤", category: "1:1문의", status: "pending", date: "2026-07-12", content: "제 계정이 정지된 사유를 알고 싶습니다." },
  { id: 11, title: "결제 시스템 고도화 - 테스트 계정 요청", author: "한지호", category: "프로젝트", status: "answered", date: "2026-06-25", content: "결제 테스트를 위한 샌드박스 계정이 필요합니다." },
  { id: 12, title: "회원 탈퇴 절차 문의", author: "오수아", category: "1:1문의", status: "pending", date: "2026-07-05", content: "회원 탈퇴는 어떻게 진행하나요?" },
  { id: 13, title: "챗봇 도입 - 데모 일정 문의", author: "신유진", category: "프로젝트", status: "pending", date: "2026-07-07", content: "사내 챗봇 데모를 언제 볼 수 있을까요?" },
  { id: 14, title: "로그인이 자꾸 풀립니다", author: "배건우", category: "1:1문의", status: "answered", date: "2026-06-27", content: "로그인 후 얼마 지나지 않아 자동으로 로그아웃됩니다." },
  { id: 15, title: "데이터 대시보드 - 접근 오류", author: "권나윤", category: "프로젝트", status: "pending", date: "2026-07-03", content: "대시보드 페이지 진입 시 오류가 발생합니다." },
  { id: 16, title: "다크모드 지원 문의", author: "김다현", category: "1:1문의", status: "pending", date: "2026-07-04", content: "다크모드를 지원할 계획이 있는지 궁금합니다." },
];

export const inquiryStatusLabel = { pending: "미답변", answered: "답변완료" };

// ---------------------------------------------
// 답변 템플릿 (관리자가 추가/수정/삭제 가능)
// ---------------------------------------------
export const ANSWER_TEMPLATES = [
  { id: 1, title: "확인 후 답변 예정", content: "안녕하세요, 문의주신 내용을 확인 중이며 빠른 시일 내에 답변 드리겠습니다. 감사합니다." },
  { id: 2, title: "기능 반영 완료 안내", content: "말씀해주신 기능이 반영되었습니다. 이용에 참고 부탁드립니다." },
  { id: 3, title: "버그 수정 완료 안내", content: "보고해주신 오류는 수정 완료되었습니다. 다시 한 번 확인 부탁드립니다." },
  { id: 4, title: "추가 정보 요청", content: "정확한 확인을 위해 추가 정보(스크린샷, 재현 경로 등)를 알려주시면 감사하겠습니다." },
  { id: 5, title: "권한 처리 완료", content: "요청하신 권한이 정상적으로 반영되었습니다." },
  { id: 6, title: "일반 안내", content: "문의주신 사항은 담당 부서에 전달되었으며, 순차적으로 답변 드리겠습니다." },
];

// ---------------------------------------------
// 관리자 활동 로그 (대시보드 최근 활동 로그에서 사용)
// 유저의 활동이 아니라, "관리자가 한 행동"만 기록합니다.
// ---------------------------------------------
export const ADMIN_LOGS = [
  { id: 1, admin: "admin", action: "수정", targetType: "project", targetId: 1, targetLabel: "AI 에이전트 인터페이스 고도화", timestamp: "2026-07-12 09:20" },
  { id: 2, admin: "admin", action: "답변 등록", targetType: "inquiry", targetId: 1, targetLabel: "파일 업로드 용량 제한 문의", timestamp: "2026-07-12 09:10" },
  { id: 3, admin: "admin", action: "정지", targetType: "user", targetId: 15, targetLabel: "권나윤", timestamp: "2026-07-11 18:40" },
  { id: 4, admin: "admin", action: "삭제", targetType: "material", targetId: 99, targetLabel: "임시_초안.txt", timestamp: "2026-07-11 17:05" },
  { id: 5, admin: "admin", action: "태스크 생성", targetType: "task", projectId: 6, targetLabel: "보안 점검", timestamp: "2026-07-11 15:30" },
  { id: 6, admin: "admin", action: "답변 등록", targetType: "inquiry", targetId: 14, targetLabel: "로그인이 자꾸 풀립니다", timestamp: "2026-07-11 11:15" },
  { id: 7, admin: "admin", action: "팀장 변경", targetType: "project", targetId: 6, targetLabel: "결제 시스템 고도화", timestamp: "2026-07-10 16:50" },
  { id: 8, admin: "admin", action: "정지", targetType: "user", targetId: 12, targetLabel: "오수아", timestamp: "2026-07-10 14:22" },
  { id: 9, admin: "admin", action: "수정", targetType: "user", targetId: 6, targetLabel: "정하윤", timestamp: "2026-07-10 10:05" },
  { id: 10, admin: "admin", action: "자료 연결", targetType: "project", targetId: 5, targetLabel: "모바일 앱 리디자인", timestamp: "2026-07-09 17:40" },
  { id: 11, admin: "admin", action: "삭제", targetType: "inquiry", targetId: 98, targetLabel: "스팸성 문의", timestamp: "2026-07-09 13:12" },
  { id: 12, admin: "admin", action: "태스크 완료 처리", targetType: "task", projectId: 1, targetLabel: "API 설계", timestamp: "2026-07-08 20:02" },
  { id: 13, admin: "admin", action: "정지 해제", targetType: "user", targetId: 8, targetLabel: "조은우", timestamp: "2026-07-08 09:48" },
  { id: 14, admin: "admin", action: "템플릿 추가", targetType: "template", targetLabel: "권한 처리 완료", timestamp: "2026-07-07 19:10" },
  { id: 15, admin: "admin", action: "삭제", targetType: "project", targetId: 97, targetLabel: "폐기된 프로젝트(테스트)", timestamp: "2026-07-07 15:00" },
  { id: 16, admin: "admin", action: "정지", targetType: "user", targetId: 8, targetLabel: "조은우", timestamp: "2026-07-06 11:33" },
  { id: 17, admin: "admin", action: "팀원 추가", targetType: "project", targetId: 4, targetLabel: "사내 위키 리뉴얼", timestamp: "2026-07-05 16:20" },
  { id: 18, admin: "admin", action: "답변 등록", targetType: "inquiry", targetId: 6, targetLabel: "닉네임 변경 문의", timestamp: "2026-07-05 10:15" },
];

// ---------------------------------------------
// 라벨 매핑
// ---------------------------------------------
export const statusLabel = { on: "진행중", done: "완료", waiting: "대기" };
export const priorityLabel = { high: "상", medium: "중", low: "하" };
export const userStatusLabel = { active: "활동중", suspended: "정지됨" };
