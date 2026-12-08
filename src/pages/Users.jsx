import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { userStatusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

const PAGE_SIZE = 10;
const JOIN_SORT_STATES = ["-", "desc", "asc"];
const JOIN_SORT_LABEL = { "-": "-", desc: "최신순", asc: "과거순" };
const ACTIVE_STATES = ["-", "active", "suspended"];
const ACTIVE_LABEL = { "-": "전체", active: "활동중", suspended: "정지됨만" };

const SEARCH_FIELDS = [
  { value: "all", label: "전체" },
  { value: "name", label: "이름" },
  { value: "nickname", label: "닉네임" },
  { value: "username", label: "아이디" },
  { value: "email", label: "이메일" },
];

function Users() {
  const navigate = useNavigate();
  const { users, deleteUser } = useData();
  const { showToast } = useToast();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [joinSort, setJoinSort] = useState("-");
  const [statusFilter, setStatusFilter] = useState("-");
  const [deleteTarget, setDeleteTarget] = useState(null);

  function cycleJoinSort() {
    const i = JOIN_SORT_STATES.indexOf(joinSort);
    setJoinSort(JOIN_SORT_STATES[(i + 1) % JOIN_SORT_STATES.length]);
    setPage(1);
  }
  function cycleStatusFilter() {
    const i = ACTIVE_STATES.indexOf(statusFilter);
    setStatusFilter(ACTIVE_STATES[(i + 1) % ACTIVE_STATES.length]);
    setPage(1);
  }

  let filtered = users.filter((u) => {
    const q = search.toLowerCase();
    if (!q) return true;
    if (category === "all") {
      return (
        u.name.toLowerCase().includes(q) ||
        u.nickname.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }
    return String(u[category]).toLowerCase().includes(q);
  });

  if (statusFilter !== "-") {
    filtered = filtered.filter((u) => u.status === statusFilter);
  }

  if (joinSort !== "-") {
    filtered = [...filtered].sort((a, b) =>
      joinSort === "desc" ? b.joined.localeCompare(a.joined) : a.joined.localeCompare(b.joined)
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSearchChange(v) {
    setSearch(v);
    setPage(1);
  }

  function handleDeleteClick(e, user) {
    e.stopPropagation();
    setDeleteTarget(user);
  }

  function confirmDelete() {
    deleteUser(deleteTarget.id);
    showToast(`"${deleteTarget.name}" 님의 계정이 삭제되었습니다.`, "danger");
    setDeleteTarget(null);
  }

  const th = { textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "12px 14px", borderBottom: "1.5px solid var(--border)" };
  const thClickable = { ...th, cursor: "pointer", userSelect: "none" };

  return (
    <>
      <Navbar active="users" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>회원 관리</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>전체 회원을 검색하고 상세 정보를 확인·삭제할 수 있습니다.</p>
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
                <th style={{ ...th, width: "16%" }}>이름</th>
                <th style={{ ...th, width: "13%" }}>닉네임</th>
                <th style={{ ...th, width: "17%" }}>아이디</th>
                <th style={{ ...th, width: "24%" }}>이메일</th>
                <th style={{ ...thClickable, width: "13%", whiteSpace: "nowrap" }} onClick={cycleJoinSort}>가입일 {JOIN_SORT_LABEL[joinSort]}</th>
                <th style={{ ...thClickable, width: "12%", whiteSpace: "nowrap" }} onClick={cycleStatusFilter}>상태 {ACTIVE_LABEL[statusFilter]}</th>
                <th style={{ ...th, width: "5%" }}></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--muted)", padding: "32px 0" }}>검색 결과가 없습니다</td></tr>
              ) : (
                pageItems.map((u) => (
                  <tr key={u.id} onClick={() => navigate(`/users/${u.id}`)} style={{ cursor: "pointer" }}>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{u.name}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}>{u.nickname}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{u.username}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{u.email}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{u.joined}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}>
                      <span className={`badge ${u.status === "suspended" ? "badge-suspended" : "badge-active"}`}>
                        {userStatusLabel[u.status]}
                      </span>
                    </td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
                      <button onClick={(e) => handleDeleteClick(e, u)} style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border)", background: "#fff", cursor: "pointer" }}>🗑</button>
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
        title="회원 삭제"
        message={deleteTarget ? `"${deleteTarget.name}" 님을 정말 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.` : ""}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default Users;
