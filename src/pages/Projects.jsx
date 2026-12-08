import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { statusLabel, priorityLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

const PAGE_SIZE = 10;

const PRIORITY_STATES = ["-", "high", "medium", "low"];
const PRIORITY_LABEL_CYCLE = { "-": "-", high: "상", medium: "중", low: "하" };

const STATUS_STATES = ["-", "waiting", "on", "done"];
const STATUS_LABEL_CYCLE = { "-": "-", waiting: "대기", on: "진행중", done: "완료" };

const PROGRESS_STATES = ["-", "desc", "asc"];
const PROGRESS_LABEL = { "-": "-", desc: "높은순", asc: "낮은순" };

const DEADLINE_STATES = ["-", "near", "far", "done"];
const DEADLINE_LABEL = { "-": "-", near: "가까운", far: "먼", done: "완료된" };

const SEARCH_FIELDS = [
  { value: "all", label: "전체" },
  { value: "name", label: "프로젝트명" },
  { value: "leader", label: "팀장명" },
];

function parseDday(deadline) {
  const m = /^D-(\d+)$/.exec(deadline);
  return m ? parseInt(m[1], 10) : null;
}

function deadlineComparator(order) {
  return (a, b) => {
    const da = parseDday(a.deadline);
    const db = parseDday(b.deadline);
    if (da === null && db === null) return 0;
    if (da === null) return 1;
    if (db === null) return -1;
    return order === "near" ? da - db : db - da;
  };
}

function computeProgress(project) {
  if (!project.tasks || project.tasks.length === 0) return 0;
  const done = project.tasks.filter((t) => t.status === "done").length;
  return Math.round((done / project.tasks.length) * 100);
}

function Badge({ children, tone }) {
  const tones = {
    high: { background: "var(--text)", color: "#fff" },
    medium: { background: "#eef0f2", color: "var(--text)" },
    low: { background: "var(--blue-tint)", color: "var(--blue-dark)" },
    on: { background: "var(--blue-tint)", color: "var(--blue-dark)" },
    done: { background: "#eef0f2", color: "var(--muted)" },
    waiting: { background: "#fdead9", color: "#b8620b" },
  };
  return (
    <span style={{ fontSize: 12, fontWeight: 800, padding: "4px 11px", borderRadius: 6, ...tones[tone] }}>
      {children}
    </span>
  );
}

function Projects() {
  const navigate = useNavigate();
  const { projects, deleteProject } = useData();
  const { showToast } = useToast();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [priorityFilter, setPriorityFilter] = useState("-");
  const [statusFilter, setStatusFilter] = useState("-");
  const [progressSort, setProgressSort] = useState("-");
  const [deadlineSort, setDeadlineSort] = useState("-");
  const [deleteTarget, setDeleteTarget] = useState(null);

  function cycle(states, current, setter) {
    const i = states.indexOf(current);
    setter(states[(i + 1) % states.length]);
    setPage(1);
  }

  const withProgress = projects.map((p) => ({ ...p, progress: computeProgress(p) }));

  let filtered = withProgress.filter((p) => {
    const q = search.toLowerCase();
    if (!q) return true;
    if (category === "all") {
      return p.name.toLowerCase().includes(q) || p.leader.toLowerCase().includes(q);
    }
    return String(p[category]).toLowerCase().includes(q);
  });

  if (priorityFilter !== "-") filtered = filtered.filter((p) => p.priority === priorityFilter);
  if (statusFilter !== "-") filtered = filtered.filter((p) => p.status === statusFilter);
  if (deadlineSort === "done") filtered = filtered.filter((p) => p.status === "done");

  const hasDeadlineSort = deadlineSort === "near" || deadlineSort === "far";
  const hasProgressSort = progressSort === "desc" || progressSort === "asc";
  if (hasDeadlineSort || hasProgressSort) {
    filtered = [...filtered].sort((a, b) => {
      if (hasDeadlineSort) {
        const dc = deadlineComparator(deadlineSort)(a, b);
        if (dc !== 0) return dc;
      }
      if (hasProgressSort) {
        return progressSort === "desc" ? b.progress - a.progress : a.progress - b.progress;
      }
      return 0;
    });
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSearchChange(v) {
    setSearch(v);
    setPage(1);
  }

  function handleDeleteClick(e, project) {
    e.stopPropagation();
    setDeleteTarget(project);
  }

  function confirmDelete() {
    deleteProject(deleteTarget.id);
    showToast(`"${deleteTarget.name}" 프로젝트가 삭제되었으며, 팀장(${deleteTarget.leader})에게 알림이 전송되었습니다.`, "danger");
    setDeleteTarget(null);
  }

  const th = { textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "12px 14px", borderBottom: "1.5px solid var(--border)" };
  const thClickable = { ...th, cursor: "pointer", userSelect: "none" };

  return (
    <>
      <Navbar active="projects" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>프로젝트 관리</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>전체 프로젝트를 검색하고 상세 정보를 수정·삭제할 수 있습니다.</p>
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
                <th style={{ ...th, width: "28%" }}>프로젝트명</th>
                <th style={{ ...th, width: "10%" }}>팀장</th>
                <th style={{ ...thClickable, width: "14%", whiteSpace: "nowrap" }} onClick={() => cycle(PRIORITY_STATES, priorityFilter, setPriorityFilter)}>
                  우선순위 {PRIORITY_LABEL_CYCLE[priorityFilter]}
                </th>
                <th style={{ ...thClickable, width: "14%", whiteSpace: "nowrap" }} onClick={() => cycle(STATUS_STATES, statusFilter, setStatusFilter)}>
                  상태 {STATUS_LABEL_CYCLE[statusFilter]}
                </th>
                <th style={{ ...thClickable, width: "13%", whiteSpace: "nowrap" }} onClick={() => cycle(PROGRESS_STATES, progressSort, setProgressSort)}>
                  진행률 {PROGRESS_LABEL[progressSort]}
                </th>
                <th style={{ ...thClickable, width: "16%", whiteSpace: "nowrap" }} onClick={() => cycle(DEADLINE_STATES, deadlineSort, setDeadlineSort)}>
                  마감 {DEADLINE_LABEL[deadlineSort]}
                </th>
                <th style={{ ...th, width: "5%" }}></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--muted)", padding: "32px 0" }}>검색 결과가 없습니다</td></tr>
              ) : (
                pageItems.map((p) => (
                  <tr key={p.id} onClick={() => navigate(`/projects/${p.id}`)} style={{ cursor: "pointer" }}>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{p.name}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{p.leader}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}><Badge tone={p.priority}>{priorityLabel[p.priority]}</Badge></td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}><Badge tone={p.status}>{statusLabel[p.status]}</Badge></td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{p.progress}%</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{p.deadline}</td>
                    <td style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }} onClick={(e) => e.stopPropagation()}>
                      <button onClick={(e) => handleDeleteClick(e, p)} style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border)", background: "#fff", cursor: "pointer" }}>🗑</button>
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
        title="프로젝트 삭제"
        message={deleteTarget ? `"${deleteTarget.name}" 프로젝트를 정말 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요하며, 팀장에게 알림이 전송됩니다.` : ""}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default Projects;
