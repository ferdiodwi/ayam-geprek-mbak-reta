export function Letters() {
  return (
    <svg viewBox="0 0 259 80" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M0 80 11 0H48L59 80H35L34 67H24L23 80ZM25 51H33L29 17Z" />
      <path d="M62 0H93Q115 0 115 18V25Q115 35 105 38Q117 41 117 53V61Q117 80 96 80H62ZM85 15V31H88Q93 31 93 25V21Q93 15 88 15ZM85 46V65H88Q94 65 94 59V52Q94 46 88 46Z" />
      <path d="M119 80 130 0H167L178 80H154L153 67H143L142 80ZM144 51H152L148 17Z" />
      <path d="M175 0H231V20H215V80H191V20H175ZM235 0H259V80H235Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#beranda" aria-label="Ayam Geprek Abati, kembali ke beranda">
      <svg className="rooster" viewBox="0 0 78 78" fill="currentColor" aria-hidden="true">
        <path d="M13 35C-1 32 1 12 15 15Q11 6 21 4Q31 2 34 12Q42 -4 51 4Q58 10 51 19Q65 11 67 23Q68 34 52 33Z" />
        <path d="M48 54Q65 57 62 68Q58 78 44 72L33 65Z" />
        <path d="M58 38Q69 35 74 46L58 49L69 53Q65 59 56 58L49 51Z" fill="var(--paper)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M58 41C62 20 36 15 23 24Q10 30 10 46Q10 54 4 60Q8 63 14 62L10 69Q18 71 23 68L22 74C40 76 54 68 56 55Z" fill="var(--paper)" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M60 44Q47 54 41 46Q43 56 57 53M20 41Q23 31 35 29Q25 33 20 41M22 51Q22 44 28 43Z" />
        <path d="M40 38Q45 30 50 37M31 51L28 55M36 52L34 55" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="brand-name">
        <span>AYAM GEPREK</span>
        <Letters />
      </span>
    </a>
  );
}

export function Rays() {
  return (
    <svg className="rays" viewBox="0 0 92 80" fill="currentColor" aria-hidden="true">
      <path d="M4 45Q8 20 16 5Q19 -1 28 3Q32 5 29 10L9 46Q4 52 4 45M27 54Q43 31 66 14Q72 9 78 18Q80 22 74 26L31 58Q24 62 27 54M42 72Q67 60 84 58Q91 57 91 66Q92 70 85 71L43 77Q36 77 42 72" />
    </svg>
  );
}

export function Chili() {
  return (
    <svg className="chili" viewBox="0 0 156 104" fill="currentColor" aria-hidden="true">
      <path d="M105 24Q116 1 140 3Q149 4 146 10Q144 13 139 11Q119 9 114 28L121 37Q119 42 112 43L113 51Q103 51 99 41L86 38L93 31Q84 30 83 24Q95 20 105 24" />
      <path d="M84 30Q63 30 56 54Q47 78 8 86C-1 88 2 93 11 94Q75 109 112 58L110 54Q102 53 97 44L80 41L87 34Z" />
      <g fill="var(--paper)">
        <path d="M78 36Q67 40 60 58Q53 75 34 81Q49 75 58 53Q66 35 78 36M13 90Q62 92 94 62Q61 98 13 90M80 49L68 62L74 51ZM58 85L55 92L60 85ZM66 82L62 90L69 81ZM74 78L69 87L77 77ZM82 73L77 83L85 72ZM90 67L85 77L93 66ZM98 60L93 70L102 58Z" />
      </g>
    </svg>
  );
}
