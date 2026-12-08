import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Avatar from "../components/Avatar";
import ConfirmModal from "../components/ConfirmModal";
import { taskStatusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

function computeProgress(project) {
  if (!project.tasks || project.tasks.length === 0) return 0;
  const done = project.tasks.filter((t) => t.status === "done").length;
  return Math.round((done / project.tasks.length) * 100);
}

const inputStyle = { width: "100%", padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16 };
const labelStyle = { display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 };

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    projects, users, materials,
    updateProjectInfo, transferLeader, addProjectMember, removeProjectMember,
    addTask, updateTask, deleteTask,
    attachMaterialToProject, detachMaterialFromProject, deleteProject,
  } = useData();
  const { showToast } = useToast();

  const project = projects.find((p) => p.id === Number(id)) || projects[0];
  const progress = computeProgress(project);
  const members = users.filter((u) => project.members.includes(u.id));
  const nonMembers = users.filter((u) => !project.members.includes(u.id));
  const attachedMaterials = materials.filter((m) => project.materials.includes(m.id));
  const unattachedMaterials = materials.filter((m) => !project.materials.includes(m.id));

  // ---- 프로젝트 정보 수정 폼 상태 ----
  const [nameInput, setNameInput] = useState(project.name);
  const [priorityInput, setPriorityInput] = useState(project.priority);
  const [statusInput, setStatusInput] = useState(project.status);
  const [contentInput, setContentInput] = useState("프로젝트 설명 텍스트 (프로토타입 샘플)");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // ---- 팀장 변경 (선택만으로는 반영되지 않음) ----
  const [pendingLeader, setPendingLeader] = useState(project.leader);

  // ---- 팀원 추가 ----
  const [newMemberId, setNewMemberId] = useState("");

  // ---- 태스크 추가 ----
  const [taskTitle, setTaskTitle] = useState("");
  const [taskAssignee, setTaskAssignee] = useState("");
  const [taskDueDate, setTaskDueDate] = useState("");

  // ---- 자료 연결 ----
  const [selectedMaterialId, setSelectedMaterialId] = useState("");

  // ---- 모달 상태 ----
  const [showInfoNotifyModal, setShowInfoNotifyModal] = useState(false);
  const [showLeaderConfirm, setShowLeaderConfirm] = useState(false);
  const [kickTarget, setKickTarget] = useState(null);
  const [deleteTaskTarget, setDeleteTaskTarget] = useState(null);
  const [showDeleteProjectModal, setShowDeleteProjectModal] = useState(false);

  useEffect(() => {
    setNameInput(project.name);
    setPriorityInput(project.priority);
    setStatusInput(project.status);
    setPendingLeader(project.leader);
    setNewMemberId("");
    setTaskTitle("");
    setTaskAssignee(members[0] ? String(members[0].id) : "");
    setTaskDueDate("");
    setSelectedMaterialId("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function getUserName(userId) {
    const u = users.find((u) => u.id === userId);
    return u ? u.name : "알 수 없음";
  }

  // ---------------- 프로젝트 정보 저장 ----------------
  function handleSaveInfo() {
    updateProjectInfo(project.id, { name: nameInput, priority: priorityInput, status: statusInput });
    showToast("변경사항이 저장되었습니다.", "success");
    setShowInfoNotifyModal(true);
  }

  function confirmInfoNotify() {
    showToast(`팀장(${project.leader})에게 알림이 전송되었습니다.`, "info");
    setShowInfoNotifyModal(false);
  }

  // ---------------- 팀장 양도 ----------------
  function handleTransferClick() {
    if (pendingLeader === project.leader) {
      showToast("현재 팀장과 동일합니다.", "info");
      return;
    }
    setShowLeaderConfirm(true);
  }

  function confirmTransfer() {
    const prevLeader = project.leader;
    transferLeader(project.id, pendingLeader);
    showToast(`팀장 권한이 ${prevLeader} 님에서 ${pendingLeader} 님으로 양도되었습니다. 두 분께 알림이 전송되었습니다.`, "success");
    setShowLeaderConfirm(false);
  }

  // ---------------- 팀원 추가/방출 ----------------
  function handleAddMember() {
    if (!newMemberId) return;
    addProjectMember(project.id, Number(newMemberId));
    showToast(`${getUserName(Number(newMemberId))} 님이 팀원으로 추가되었습니다.`, "success");
    setNewMemberId("");
  }

  function confirmKick() {
    removeProjectMember(project.id, kickTarget.id);
    showToast(`${kickTarget.name} 님이 프로젝트에서 방출되었습니다.`, "danger");
    setKickTarget(null);
  }

  // ---------------- 태스크 ----------------
  function handleAddTask() {
    if (!taskTitle.trim() || !taskAssignee) {
      showToast("태스크명과 담당자를 입력해주세요.", "danger");
      return;
    }
    addTask(project.id, { title: taskTitle.trim(), assignee: Number(taskAssignee), dueDate: taskDueDate || "-", status: "todo" });
    showToast("태스크가 추가되었습니다.", "success");
    setTaskTitle("");
    setTaskDueDate("");
  }

  function handleTaskStatusChange(task, newStatus) {
    updateTask(project.id, task.id, { status: newStatus });
  }

  function handleTaskAssigneeChange(task, newAssigneeId) {
    updateTask(project.id, task.id, { assignee: Number(newAssigneeId) });
  }

  function confirmDeleteTask() {
    const assigneeName = getUserName(deleteTaskTarget.assignee);
    deleteTask(project.id, deleteTaskTarget.id);
    showToast(`"${deleteTaskTarget.title}" 태스크가 삭제되었으며, 담당자(${assigneeName})에게 알림이 전송되었습니다.`, "danger");
    setDeleteTaskTarget(null);
  }

  // ---------------- 자료 연결 ----------------
  function handleAttachMaterial() {
    if (!selectedMaterialId) return;
    attachMaterialToProject(project.id, Number(selectedMaterialId));
    setSelectedMaterialId("");
  }

  function handleDetachMaterial(materialId) {
    detachMaterialFromProject(project.id, materialId);
  }

  // ---------------- 프로젝트 삭제 ----------------
  function confirmDeleteProject() {
    const leaderName = project.leader;
    deleteProject(project.id);
    showToast(`프로젝트가 삭제되었으며, 팀장(${leaderName})에게 알림이 전송되었습니다.`, "danger");
    setShowDeleteProjectModal(false);
    navigate("/projects");
  }

  return (
    <>
      <Navbar active="projects" />
      <main>
        <span onClick={() => navigate("/projects")} style={{ display: "inline-block", fontSize: 15, fontWeight: 700, color: "var(--muted)", marginBottom: 18, cursor: "pointer" }}>
          &larr; 프로젝트 목록으로
        </span>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>{project.name}</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>팀장 {project.leader} · 진행률 {progress}% · 마감 {project.deadline}</p>
        </div>

        {/* 프로젝트 정보 수정 */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>프로젝트 정보 수정</div>
          <div style={{ marginBottom: 22 }}>
            <label style={labelStyle}>프로젝트명</label>
            <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px" }}>
            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>시작일</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>종료일</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={inputStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 22 }}>
            <label style={labelStyle}>내용</label>
            <textarea value={contentInput} onChange={(e) => setContentInput(e.target.value)} style={{ ...inputStyle, minHeight: 100, resize: "vertical" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px" }}>
            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>우선순위</label>
              <select value={priorityInput} onChange={(e) => setPriorityInput(e.target.value)} style={inputStyle}>
                <option value="high">상</option>
                <option value="medium">중</option>
                <option value="low">하</option>
              </select>
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>상태</label>
              <select value={statusInput} onChange={(e) => setStatusInput(e.target.value)} style={inputStyle}>
                <option value="waiting">대기중</option>
                <option value="on">진행중</option>
                <option value="done">완료</option>
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={labelStyle}>진행률 (자동 계산)</label>
            <div style={{ height: 10, background: "#eef0f2", borderRadius: 6, overflow: "hidden", marginBottom: 8 }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "var(--blue)" }}></div>
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)" }}>태스크 완료 개수를 기준으로 자동 산출되며, 수동으로 변경할 수 없습니다.</p>
          </div>
          <button onClick={handleSaveInfo} style={{ background: "var(--blue)", color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", marginTop: 14 }}>
            변경사항 저장
          </button>
        </div>

        {/* 태스크 관리 */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>태스크 목록</div>

          {project.tasks.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 18 }}>등록된 태스크가 없습니다.</p>
          ) : (
            project.tasks.map((t) => (
              <div key={t.id} className="task-row">
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.title}</div>
                <select value={t.assignee} onChange={(e) => handleTaskAssigneeChange(t, e.target.value)} className="task-status-select">
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
                <span style={{ fontSize: 14, color: "var(--muted)", whiteSpace: "nowrap" }}>{t.dueDate}</span>
                <select value={t.status} onChange={(e) => handleTaskStatusChange(t, e.target.value)} className="task-status-select">
                  <option value="todo">{taskStatusLabel.todo}</option>
                  <option value="in_progress">{taskStatusLabel.in_progress}</option>
                  <option value="done">{taskStatusLabel.done}</option>
                </select>
                <button onClick={() => setDeleteTaskTarget(t)} style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border)", background: "#fff", cursor: "pointer" }}>🗑</button>
              </div>
            ))
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap", alignItems: "center" }}>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="새 태스크명"
              style={{ flex: "2 1 200px", padding: "11px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }}
            />
            <select value={taskAssignee} onChange={(e) => setTaskAssignee(e.target.value)} style={{ flex: "1 1 120px", padding: "11px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }}>
              <option value="">담당자 선택</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <input type="date" value={taskDueDate} onChange={(e) => setTaskDueDate(e.target.value)} style={{ flex: "1 1 150px", padding: "11px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }} />
            <button onClick={handleAddTask} style={{ background: "var(--blue)", color: "#fff", padding: "11px 20px", borderRadius: 9, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
              태스크 추가
            </button>
          </div>
        </div>

        {/* 팀장 관리 */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>팀장 관리</div>
          <div style={{ marginBottom: 22 }}>
            <label style={labelStyle}>현재 팀장: {project.leader}</label>
            <select value={pendingLeader} onChange={(e) => setPendingLeader(e.target.value)} style={inputStyle}>
              {members.map((m) => (
                <option key={m.id} value={m.name}>{m.name}</option>
              ))}
            </select>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>선택만으로는 반영되지 않으며, 아래 버튼을 눌러야 실제로 팀장이 변경됩니다.</p>
          </div>
          <button onClick={handleTransferClick} style={{ background: "#fff", color: "var(--text)", border: "1.5px solid var(--border)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            팀장 권한 양도
          </button>
        </div>

        {/* 팀원 목록 */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>팀원 목록</div>
          {members.map((m) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 16px", border: "1px solid var(--border)", borderRadius: 10, marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar name={m.name} size={32} />
                <div>
                  <span style={{ fontSize: 15, fontWeight: 700 }}>{m.name}</span>
                  <span style={{ fontSize: 13, color: "var(--muted)", marginLeft: 8, fontWeight: 600 }}>{m.name === project.leader ? "팀장" : "팀원"}</span>
                </div>
              </div>
              {m.name !== project.leader && (
                <button onClick={() => setKickTarget(m)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "8px 16px", borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                  방출
                </button>
              )}
            </div>
          ))}

          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <select value={newMemberId} onChange={(e) => setNewMemberId(e.target.value)} style={{ flex: 1, padding: "11px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }}>
              <option value="">팀원으로 추가할 회원 선택</option>
              {nonMembers.map((u) => (
                <option key={u.id} value={u.id}>{u.name} ({u.username})</option>
              ))}
            </select>
            <button onClick={handleAddMember} style={{ background: "var(--blue)", color: "#fff", padding: "11px 20px", borderRadius: 9, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
              팀원 추가/초대
            </button>
          </div>
        </div>

        {/* 첨부 자료 */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>첨부 자료</div>
          {attachedMaterials.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 18 }}>연결된 자료가 없습니다.</p>
          ) : (
            attachedMaterials.map((m) => {
              const latest = m.versions[m.versions.length - 1];
              return (
                <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 16px", border: "1px solid var(--border)", borderRadius: 10, marginBottom: 12 }}>
                  <Link to={`/materials/${m.id}`} style={{ fontWeight: 700, fontSize: 15, color: "var(--blue-dark)" }}>
                    {m.title} <span style={{ color: "var(--muted)", fontWeight: 600 }}>({latest.fileName})</span>
                  </Link>
                  <button onClick={() => handleDetachMaterial(m.id)} style={{ background: "#fff", color: "var(--muted)", border: "1.5px solid var(--border)", padding: "8px 16px", borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                    연결 해제
                  </button>
                </div>
              );
            })
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <select value={selectedMaterialId} onChange={(e) => setSelectedMaterialId(e.target.value)} style={{ flex: 1, padding: "11px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }}>
              <option value="">연결할 자료 선택 (기존 업로드된 자료실 파일)</option>
              {unattachedMaterials.map((m) => (
                <option key={m.id} value={m.id}>{m.title}</option>
              ))}
            </select>
            <button onClick={handleAttachMaterial} style={{ background: "var(--blue)", color: "#fff", padding: "11px 20px", borderRadius: 9, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
              자료 연결
            </button>
          </div>
        </div>

        {/* 위험 구역 */}
        <div style={{ border: "1.5px solid var(--danger-tint)", background: "#fff9f9", borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 19, fontWeight: 800, color: "var(--danger)", marginBottom: 18 }}>위험 구역</div>
          <button onClick={() => setShowDeleteProjectModal(true)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            프로젝트 삭제
          </button>
        </div>
      </main>

      <ConfirmModal
        open={showInfoNotifyModal}
        title="변경사항 알림"
        message="정보 변경사항을 팀장에게 알림으로 보내시겠습니까?"
        confirmLabel="예"
        cancelLabel="아니요"
        onConfirm={confirmInfoNotify}
        onCancel={() => setShowInfoNotifyModal(false)}
      />

      <ConfirmModal
        open={showLeaderConfirm}
        title="팀장 권한 양도"
        message={`${project.leader} 님에서 ${pendingLeader} 님으로 팀장 권한을 양도하시겠습니까?`}
        confirmLabel="양도"
        onConfirm={confirmTransfer}
        onCancel={() => setShowLeaderConfirm(false)}
      />

      <ConfirmModal
        open={!!kickTarget}
        title="팀원 방출"
        message={kickTarget ? `${kickTarget.name} 님을 프로젝트에서 방출하시겠습니까?` : ""}
        confirmLabel="방출"
        danger
        onConfirm={confirmKick}
        onCancel={() => setKickTarget(null)}
      />

      <ConfirmModal
        open={!!deleteTaskTarget}
        title="태스크 삭제"
        message={deleteTaskTarget ? `"${deleteTaskTarget.title}" 태스크를 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.` : ""}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDeleteTask}
        onCancel={() => setDeleteTaskTarget(null)}
      />

      <ConfirmModal
        open={showDeleteProjectModal}
        title="프로젝트 삭제"
        message={`"${project.name}" 프로젝트를 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요하며, 팀장에게 알림이 전송됩니다.`}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={confirmDeleteProject}
        onCancel={() => setShowDeleteProjectModal(false)}
      />
    </>
  );
}

export default ProjectDetail;
