/* ─────────────────────────────────────────────────────────────
   사이트 내용은 이 파일만 고치면 됩니다.

   차시 추가: 해당 단원의 lessons 안에 한 줄을 넣습니다.
     { title: '차시 제목', video: '유튜브 주소', note: 'pdf/필기.pdf', pdf: 'pdf/문제지.pdf', sol: 'pdf/풀이.pdf' }
   - video: 유튜브 주소를 그대로 붙여 넣으면 단원 페이지 안에서 바로 재생됩니다.
   - pdf:   문제지 PDF. pdf 폴더에 넣고 그 경로를 적습니다. 없으면 '' 로 둡니다.
   - note:  강의 필기 PDF. 강의 화면과 같은 자료(문제만 있고 빈칸). 없으면 빼거나 '' 로 둡니다.
   - sol:   풀이 PDF. 문제지와 따로 올립니다. 없으면 빼거나 '' 로 둡니다.

   공지 추가: SITE.posts 맨 위에 한 줄을 넣습니다.
     { title: '제목', body: '내용', at: '2027-03-01' }
   ───────────────────────────────────────────────────────────── */

const SITE = {
  openDate: '2027-03-01',
  channelUrl: '',            // 유튜브 채널 주소
  egg: 'xxnimyarok',         // 이스터 에그용 인스타 아이디를 거꾸로 적은 것
  posts: []
};

/* 단원은 2022 개정 교육과정(2028 수능 범위)의 과목·대단원을 따릅니다. */
const UNITS = [
  /* 대수 */
  { id: 'm1',  track: 'math', course: '대수', unit: '지수함수와 로그함수', title: '거듭제곱근과 지수법칙', lessons: [
    { title: '세트 1 · 14칸 98문제', video: '', note: 'pdf/M01-note.pdf', pdf: 'pdf/M01-set1.pdf', sol: 'pdf/M01-set1-sol.pdf' }
  ] },
  { id: 'm2',  track: 'math', course: '대수', unit: '지수함수와 로그함수', title: '로그', lessons: [] },
  { id: 'm3',  track: 'math', course: '대수', unit: '지수함수와 로그함수', title: '지수·로그 방정식', lessons: [] },
  { id: 'm4',  track: 'math', course: '대수', unit: '삼각함수', title: '호도법과 부채꼴', lessons: [] },
  { id: 'm5',  track: 'math', course: '대수', unit: '삼각함수', title: '삼각함수의 값', lessons: [] },
  { id: 'm6',  track: 'math', course: '대수', unit: '삼각함수', title: '사인법칙과 코사인법칙', lessons: [] },
  { id: 'm7',  track: 'math', course: '대수', unit: '수열', title: '등차수열', lessons: [] },
  { id: 'm8',  track: 'math', course: '대수', unit: '수열', title: '등비수열', lessons: [] },
  { id: 'm9',  track: 'math', course: '대수', unit: '수열', title: '합의 기호 Σ', lessons: [] },
  /* 미적분Ⅰ */
  { id: 'm10', track: 'math', course: '미적분Ⅰ', unit: '함수의 극한과 연속', title: '함수의 극한', lessons: [] },
  { id: 'm11', track: 'math', course: '미적분Ⅰ', unit: '미분', title: '다항함수 미분', lessons: [] },
  { id: 'm12', track: 'math', course: '미적분Ⅰ', unit: '미분', title: '접선의 방정식', lessons: [] },
  { id: 'm13', track: 'math', course: '미적분Ⅰ', unit: '미분', title: '극대와 극소', lessons: [] },
  { id: 'm14', track: 'math', course: '미적분Ⅰ', unit: '적분', title: '부정적분과 정적분', lessons: [] },
  { id: 'm15', track: 'math', course: '미적분Ⅰ', unit: '적분', title: '넓이와 속도·거리', lessons: [] },
  /* 확률과 통계 */
  { id: 'm16', track: 'math', course: '확률과 통계', unit: '경우의 수', title: '순열과 조합', lessons: [] },
  { id: 'm17', track: 'math', course: '확률과 통계', unit: '경우의 수', title: '이항정리', lessons: [] },
  { id: 'm18', track: 'math', course: '확률과 통계', unit: '확률', title: '확률', lessons: [] },
  { id: 'm19', track: 'math', course: '확률과 통계', unit: '통계', title: '기댓값과 표준편차', lessons: [] },
  { id: 'm20', track: 'math', course: '확률과 통계', unit: '통계', title: '이항분포와 정규분포', lessons: [] },
  { id: 'm21', track: 'math', course: '확률과 통계', unit: '통계', title: '표본평균과 추정', lessons: [] },
  /* 통합과학1 */
  { id: 's1',  track: 'sci', course: '통합과학1', unit: '과학의 기초', title: '기본량과 단위 환산', lessons: [] },
  { id: 's2',  track: 'sci', course: '통합과학1', unit: '물질과 규칙성', title: '원자와 이온의 전자 수', lessons: [] },
  { id: 's3',  track: 'sci', course: '통합과학1', unit: '시스템과 상호작용', title: '중력에 의한 운동', lessons: [] },
  { id: 's4',  track: 'sci', course: '통합과학1', unit: '시스템과 상호작용', title: '운동량과 충격량', lessons: [] },
  /* 통합과학2 */
  { id: 's5',  track: 'sci', course: '통합과학2', unit: '변화와 다양성', title: '산화와 환원', lessons: [] },
  { id: 's6',  track: 'sci', course: '통합과학2', unit: '변화와 다양성', title: '중화 반응의 양적 관계', lessons: [] },
  { id: 's7',  track: 'sci', course: '통합과학2', unit: '환경과 에너지', title: '에너지 전환과 효율', lessons: [] }
];
