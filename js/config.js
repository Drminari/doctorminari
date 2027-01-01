/* ==========================================================
   config.js — 사이트 전체 설정
   자주 바꾸는 값(이메일, D-DAY 기준일 등)을 한곳에 모았습니다.
   ========================================================== */
const SITE = {
  // 문의·구독·천인샵 알림 메일을 받을 주소
  email: "doctorminari@gmail.com",

  // 상단 D-DAY 카운터: startDate 에 D-{total} 이 표시되고, 하루마다 1씩 줄어듭니다.
  dday: {
    startDate: "2026-10-08",   // 기준일 (YYYY-MM-DD)
    total: 9999                // 기준일 당일의 D- 숫자
  },

  // 방문자 카운터 저장 이름 (abacus.jasoncameron.dev 무료 서비스). 바꾸면 0부터 다시 셉니다.
  counterName: "drminari-doctorminari",

  // true: 칼럼을 최신 날짜순으로 자동 정렬 / false: 데이터 파일에 적은 순서 그대로
  sortPostsByDate: false
};
