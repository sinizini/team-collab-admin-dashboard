import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { statusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";

function computeProgress(project) {
  if (!project.tasks || project.tasks.length === 0) return 0;
  const done = project.tasks.filter((t) => t.status === "done").length;
  return Math.round((done / project.tasks.length) * 100);
}

function Dashboard() {
  const navigate = useNavigate();
  const { users: USERS, projects: PROJECTS, inquiries: INQUIRIES, materials: MATERIALS, logs } = useData();

  const totalUsers = USERS.length;
  const onProjects = PROJECTS.filter((p) => p.status === "on").length;
  const pendingInquiries = INQUIRIES.filter((i) => i.status === "pending").length;
  const totalProjects = PROJECTS.length;

  const statCards = [
    { label: "전체 회원 수", value: totalUsers, color: "var(--text)", to: "/users" },
    { label: "진행중 프로젝트", value: onProjects, color: "var(--blue)", to: "/projects" },
    { label: "미답변 문의", value: pendingInquiries, color: "var(--danger)", to: "/inquiries" },
    { label: "전체 프로젝트 수", value: totalProjects, color: "var(--text)", to: "/projects" },
  ];

  const recentLogs = logs.slice(0, 8);

  function handleLogClick(log) {
    if (log.targetType === "user") {
      const exists = USERS.find((u) => u.id === log.targetId);
      navigate(exists ? `/users/${log.targetId}` : "/users");
    } else if (log.targetType === "project") {
      const exists = PROJECTS.find((p) => p.id === log.targetId);
      navigate(exists ? `/projects/${log.targetId}` : "/projects");
    } else if (log.targetType === "task") {
      const exists = PROJECTS.find((p) => p.id === log.projectId);
      navigate(exists ? `/projects/${log.projectId}` : "/projects");
    } else if (log.targetType === "material") {
      const exists = MATERIALS.find((m) => m.id === log.targetId);
      navigate(exists ? `/materials/${log.targetId}` : "/materials");
    } else if (log.targetType === "inquiry") {
      const exists = INQUIRIES.find((i) => i.id === log.targetId);
      navigate(exists ? `/inquiries/${log.targetId}` : "/inquiries");
    } else if (log.targetType === "template") {
      navigate("/templates");
    }
  }

  return (
    <>
      <Navbar active="dashboard" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>대시보드</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>전체 현황을 한눈에 확인합니다.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 28 }}>
          {statCards.map((s) => (
            <div key={s.label} className="card" style={{ padding: "24px 26px", cursor: "pointer" }} onClick={() => navigate(s.to)}>
              <div style={{ fontSize: 14, color: "var(--muted)", fontWeight: 700, marginBottom: 10 }}>{s.label}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20, alignItems: "start" }}>
          <div className="card">
            <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>전체 프로젝트 진행도</div>
            {PROJECTS.map((p) => {
              const progress = computeProgress(p);
              return (
                <div
                  key={p.id}
                  onClick={() => navigate(`/projects/${p.id}`)}
                  style={{ border: "1px solid var(--border)", borderRadius: 12, padding: "20px 22px", marginBottom: 14, cursor: "pointer" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{p.name}</span>
                    <span style={{ fontSize: 12, fontWeight: 800, background: "var(--blue-tint)", color: "var(--blue-dark)", padding: "4px 11px", borderRadius: 6 }}>
                      {statusLabel[p.status]}
                    </span>
                  </div>
                  <div style={{ height: 8, background: "#eef0f2", borderRadius: 6, overflow: "hidden", marginBottom: 8 }}>
                    <div style={{ height: "100%", width: `${progress}%`, background: "var(--blue)" }}></div>
                  </div>
                  <div style={{ fontSize: 14, color: "var(--muted)", display: "flex", justifyContent: "space-between" }}>
                    <span>팀장 {p.leader}</span>
                    <span>{progress}% · {p.deadline}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card" style={{ padding: "28px 0 8px" }}>
            <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 8, padding: "0 32px" }}>최근 활동 로그</div>
            <p style={{ fontSize: 13, color: "var(--muted)", padding: "0 32px", marginBottom: 12 }}>관리자가 수행한 작업 내역입니다.</p>
            <div>
              {recentLogs.length === 0 ? (
                <div style={{ padding: "24px 32px", color: "var(--muted)", fontSize: 14 }}>활동 내역이 없습니다.</div>
              ) : (
                recentLogs.map((log) => (
                  <div key={log.id} className="activity-item" style={{ padding: "14px 32px" }} onClick={() => handleLogClick(log)}>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>admin</span>
                      <span style={{ fontSize: 15, color: "var(--muted)" }}> 님이 </span>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>{log.targetLabel}</span>
                      <span style={{ fontSize: 15, color: "var(--muted)" }}>{log.action.endsWith("완료") || log.action.endsWith("변경") || log.action.endsWith("추가") || log.action.endsWith("등록") || log.action.endsWith("해제") ? "을(를) " : "에 대해 "}{log.action}했습니다.</span>
                    </div>
                    <span style={{ fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap", marginLeft: 12 }}>{log.timestamp}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Dashboard;
