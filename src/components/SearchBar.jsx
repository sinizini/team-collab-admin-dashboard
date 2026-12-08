// 각 목록 페이지 상단에서 공용으로 쓰는 검색 바
// 검색창이 먼저 오고, "분류:" 드롭다운이 검색창 오른쪽에 나란히 위치
function SearchBar({ fields, category, onCategoryChange, value, onChange, placeholder }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "nowrap" }}>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ maxWidth: 320, width: "100%", padding: "10px 16px", border: "1.5px solid var(--border)", borderRadius: 9 }}
      />
      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)", whiteSpace: "nowrap" }}>분류:</span>
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{ padding: "10px 12px", border: "1.5px solid var(--border)", borderRadius: 9, fontWeight: 600 }}
      >
        {fields.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
