const COLORS = ["#4453f4", "#2f9e6e", "#e0a63c", "#c2467a", "#8a4fd6", "#1a9bb0", "#d9714e"];

function hashColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = str.charCodeAt(i) + ((h << 5) - h);
  }
  return COLORS[Math.abs(h) % COLORS.length];
}

function Avatar({ name, size = 30 }) {
  const label = name || "?";
  const initial = label.charAt(0);
  const bg = hashColor(label);
  return (
    <div
      title={name}
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: "50%",
        background: bg,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        fontSize: size * 0.42,
        flexShrink: 0,
      }}
    >
      {initial}
    </div>
  );
}

export default Avatar;
