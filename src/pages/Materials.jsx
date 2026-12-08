import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

const PAGE_SIZE = 10;
const DATE_SORT_STATES = ["-", "desc", "asc"];
const DATE_SORT_LABEL = { "-": "-", desc: "최신순", asc: "과거순" };

const SEARCH_FIELDS = [
  { value: "all", label: "전체" },
  { value: "title", label: "제목" },
  { value: "project", label: "프로젝트" },
];

function Materials() {
  const navigate = useNavigate();
  const { materials, deleteMaterial } = useData();
  const { showToast } = useToast();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [dateSort, setDateSort] = useState("-");
  const [deleteTarget, setDeleteTarget] = useState(null);

  function cycleDateSort() {
    const i = DATE_SORT_STATES.indexOf(dateSort);
    setDateSort(DATE_SORT_STATES[(i + 1) % DATE_SORT_STATES.length]);
    setPage(1);
  }

  const withLatest = materials.map((m) => {
    const latest = m.versions[m.versions.length - 1];
    return { ...m, uploader: latest.uploader, date: latest.date, fileName: latest.fileName };
  });

  let filtered = withLatest.filter((m) => {
    const q = search.toLowerCase();
    if (!q) return true;
    if (category === "all") {
      return (
        m.title.toLowerCase().includes(q) ||
        m.project.toLowerCase().includes(q) ||
        m.uploader.toLowerCase().includes(q)
      );
    }
    return String(m[category]).toLowerCase().includes(q);
  });

  if (dateSort !== "-") {
    filtered = [...filtered].sort((a, b) =>
      dateSort === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSearchChange(v) {
    setSearch(v);
    setPage(1);
  }

  function handleDeleteClick(e, material) {
    e.stopPropagation();
    setDeleteTarget(material);
  }

  function confirmDelete() {
    deleteMaterial(deleteTarget.id);
    showToast(`"${deleteTarget.title}" 자료가 삭제되었으며, 업로더(${deleteTarget.uploader})에게 알림이 전송되었습니다.`, "danger");
    setDeleteTarget(null);
  }

  const th = { textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "12px 14px", borderBottom: "1.5px solid var(--border)" };
  const thClickable = { ...th, cursor: "pointer", userSelect: "none" };

  return (
    <>
      <Navbar active="materials" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>자료실 관리</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>전체 프로젝트의 업로드 자료를 검색하고 상세 정보를 확인·삭제할 수 있습니다.</p>
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <SearchBar
              fields={SEARCH_FIELDS}
              category={category}
              onCategoryChange={setCategory}
              value={search}
              onChange={handleSearchChange}
              placeholder="검색어를 입력하세요"
            />
            <span style={{ fontSize: 14, color: "var(--muted)", fontWeight: 600 }}>총 {filtered.length}건</span>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: "32%" }}>제목</th>
                <th style={{ ...th, width: "24%" }}>프로젝트</th>
                <th style={{ ...th, width: "14%" }}>업로더</th>
                <th style={{ ...th, width: "8%" }}>버전</th>
                <th style={{ ...thClickable, width: "17%", whiteSpace: "nowrap" }} onClick={cycleDateSort}>등록일 {DATE_SORT_LABEL[dateSort]}</th>
                <th style={{ ...th, width: "5%" }}></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--muted)", padding: "32px 0" }}>검색 결과가 없습니다</td></tr>
              ) : (
                pageItems.map((m) => (
                  <tr key={m.id} onClick={() => navigate(`/materials/${m.id}`)} style={{ cursor: "pointer" }}>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{m.title}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{m.project}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{m.uploader}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>v{m.versions.length}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{m.date}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
                      <button onClick={(e) => handleDeleteClick(e, m)} style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border)", background: "#fff", cursor: "pointer" }}>🗑</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 24 }}>
            <button className="pagination-btn" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className="pagination-btn"
                onClick={() => setPage(n)}
                style={{ fontWeight: n === currentPage ? 800 : 600, background: n === currentPage ? "var(--blue)" : "#fff", color: n === currentPage ? "#fff" : "var(--text)" }}
              >
                {n}
              </button>
            ))}
            <button className="pagination-btn" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>›</button>
          </div>
        </div>
      </main>

      <ConfirmModal
        open={!!deleteTarget}
        title="자료 삭제"
        message={deleteTarget ? `"${deleteTarget.title}" 자료를 정말 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.` : ""}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default Materials;
