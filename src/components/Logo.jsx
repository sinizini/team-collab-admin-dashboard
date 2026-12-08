// ohap.io ("오합지졸") 브랜드 로고 - 벡터(SVG)로 재구현, 배경 투명
// LogoIcon: 상단바 등 좁은 공간용 축약 아이콘
// LogoFull: 로그인 화면 등 큰 공간용 전체 로고 (도형 5개 + 워드마크)

function Face({ cx, cy, r, eyeGap = 0.32, eyeY = -0.06, mouthY = 0.18, mouthW = 0.42 }) {
  const ex = r * eyeGap;
  const ey = cy + r * eyeY;
  const mw = r * mouthW;
  return (
    <>
      <circle cx={cx - ex} cy={ey} r={r * 0.09} fill="#15161a" />
      <circle cx={cx + ex} cy={ey} r={r * 0.09} fill="#15161a" />
      <path
        d={`M ${cx - mw} ${cy + r * mouthY} Q ${cx} ${cy + r * (mouthY + 0.28)} ${cx + mw} ${cy + r * mouthY}`}
        stroke="#15161a"
        strokeWidth={Math.max(r * 0.07, 1.6)}
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

export function LogoIcon({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-6 32 62)">
        <rect x="6" y="34" width="52" height="52" rx="16" fill="#e8b23c" />
      </g>
      <Face cx={32} cy={62} r={20} />
      <circle cx="68" cy="36" r="26" fill="#4a90e2" />
      <Face cx={68} cy={36} r={22} />
    </svg>
  );
}

export function LogoFull({ height = 56, showTagline = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <svg height={height} viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">
        {/* 노랑 사각형 */}
        <g transform="rotate(-8 55 78)">
          <rect x="15" y="38" width="80" height="80" rx="22" fill="#e8b23c" />
        </g>
        <Face cx={55} cy={78} r={32} />

        {/* 파랑 원 */}
        <circle cx="150" cy="55" r="42" fill="#4a90e2" />
        <Face cx={150} cy={55} r={36} />

        {/* 초록 삼각형 */}
        <polygon points="228,110 190,50 266,50" fill="#3fbf72" />
        <Face cx={228} cy={78} r={22} eyeY={0.15} mouthY={0.42} />

        {/* 빨강 오각형 */}
        <polygon points="308,30 340,55 328,92 288,92 276,55" fill="#e2685f" />
        <Face cx={308} cy={62} r={26} />

        {/* 보라 블롭 */}
        <g transform="rotate(10 340 100)">
          <rect x="312" y="72" width="56" height="56" rx="20" fill="#a970e0" />
        </g>
        <Face cx={340} cy={100} r={20} />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 34, fontWeight: 800, color: "var(--text)" }}>오합지졸</span>
        <span style={{ fontSize: 34, fontWeight: 800, color: "var(--blue)" }}>.io</span>
      </div>
      {showTagline && (
        <div style={{ fontSize: 14, color: "var(--muted)", fontWeight: 600 }}>
          따로 놀지만, 같이 만든다
        </div>
      )}
    </div>
  );
}
