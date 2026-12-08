import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { inquiryStatusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

const PAGE_SIZE = 10;
const DATE_SORT_STATES = ["-", "desc", "asc"];
const DATE_SORT_LABEL = { "-": "-", desc: "최신순", asc: "과거순" };
const STATUS_STATES = ["-", "answered", "pending"];
const STATUS_LABEL_CYCLE = { "-": "-", answered: "답변완료", pending: "미답변" };
const CATEGORY_STATES = ["-", "1:1문의", "프로젝트"];
const CATEGORY_LABEL_CYCLE = { "-": "전체", "1:1문의": "1:1문의", "프로젝트": "프로젝트" };

const SEARCH_FIELDS = [
  { value: "all", label: "전체" },
  { value: "title", label: "제목" },
  { value: "author", label: "작성자" },
];

function Inquiries() {
  const navigate = useNavigate();
  const { inquiries, deleteInquiry } = useData();
  const { showToast } = useToast();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [dateSort, setDateSort] = useState("desc");
  const [statusFilter, setStatusFilter] = useState("-");
  const [categoryFilter, setCategoryFilter] = useState("-");
  const [deleteTarget, setDeleteTarget] = useState(null);

  function cycleDateSort() {
    const i = DATE_SORT_STATES.indexOf(dateSort);
    setDateSort(DATE_SORT_STATES[(i + 1) % DATE_SORT_STATES.length]);
    setPage(1);
  }
  function cycleStatusFilter() {
    const i = STATUS_STATES.indexOf(statusFilter);
    setStatusFilter(STATUS_STATES[(i + 1) % STATUS_STATES.length]);
    setPage(1);
  }
  function cycleCategoryFilter() {
    const i = CATEGORY_STATES.indexOf(categoryFilter);
    setCategoryFilter(CATEGORY_STATES[(i + 1) % CATEGORY_STATES.length]);
    setPage(1);
  }

  let filtered = inquiries.filter((q) => {
    const s = search.toLowerCase();
    if (!s) return true;
    if (category === "all") {
      return q.title.toLowerCase().includes(s) || q.author.toLowerCase().includes(s);
    }
    return String(q[category]).toLowerCase().includes(s);
  });

  if (statusFilter !== "-") {
    filtered = filtered.filter((q) => q.status === statusFilter);
  }
  if (categoryFilter !== "-") {
    filtered = filtered.filter((q) => q.category === categoryFilter);
  }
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

  function handleDeleteClick(e, inquiry) {
    e.stopPropagation();
    setDeleteTarget(inquiry);
  }

  function confirmDelete() {
    deleteInquiry(deleteTarget.id);
    showToast(`"${deleteTarget.title}" 문의가 삭제되었으며, 작성자(${deleteTarget.author})에게 알림이 전송되었습니다.`, "danger");
    setDeleteTarget(null);
  }

  const th = { textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "12px 14px", borderBottom: "1.5px solid var(--border)" };
  const thClickable = { ...th, cursor: "pointer", userSelect: "none" };

  return (
    <>
      <Navbar active="inquiries" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>문의사항</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>회원 문의를 검색하고 답변·삭제할 수 있습니다.</p>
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
                <th style={{ ...th, width: "12%" }}>작성자</th>
                <th style={{ ...thClickable, width: "14%", whiteSpace: "nowrap" }} onClick={cycleCategoryFilter}>분류 {CATEGORY_LABEL_CYCLE[categoryFilter]}</th>
                <th style={{ ...thClickable, width: "16%", whiteSpace: "nowrap" }} onClick={cycleStatusFilter}>상태 {STATUS_LABEL_CYCLE[statusFilter]}</th>
                <th style={{ ...thClickable, width: "16%", whiteSpace: "nowrap" }} onClick={cycleDateSort}>등록일 {DATE_SORT_LABEL[dateSort]}</th>
                <th style={{ ...th, width: "5%" }}></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--muted)", padding: "32px 0" }}>검색 결과가 없습니다</td></tr>
              ) : (
                pageItems.map((q) => (
                  <tr key={q.id} onClick={() => navigate(`/inquiries/${q.id}`)} style={{ cursor: "pointer" }}>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{q.title}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{q.author}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{q.category}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}>
                      <span className={`badge ${q.status === "pending" ? "badge-suspended" : "badge-active"}`}>
                        {inquiryStatusLabel[q.status]}
                      </span>
                    </td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{q.date}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
                      <button onClick={(e) => handleDeleteClick(e, q)} style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border)", background: "#fff", cursor: "pointer" }}>🗑</button>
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
        title="문의 삭제"
        message={deleteTarget ? `"${deleteTarget.title}" 문의를 정말 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.` : ""}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default Inquiries;
