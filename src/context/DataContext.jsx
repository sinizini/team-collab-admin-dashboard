import { createContext, useContext, useState, useCallback } from "react";
import {
  USERS as INITIAL_USERS,
  PROJECTS as INITIAL_PROJECTS,
  MATERIALS as INITIAL_MATERIALS,
  INQUIRIES as INITIAL_INQUIRIES,
  ANSWER_TEMPLATES as INITIAL_TEMPLATES,
  ADMIN_LOGS as INITIAL_LOGS,
} from "../data/mockData";

const DataContext = createContext(null);

function timestampNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export function DataProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [materials, setMaterials] = useState(INITIAL_MATERIALS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);
  const [logs, setLogs] = useState(INITIAL_LOGS);

  const addLog = useCallback((entry) => {
    setLogs((prev) => [{ id: Date.now() + Math.random(), admin: "admin", timestamp: timestampNow(), ...entry }, ...prev]);
  }, []);

  // ---------------- 회원 ----------------
  function updateUserStatus(id, status) {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
    const u = users.find((u) => u.id === id);
    addLog({ action: status === "suspended" ? "정지" : "정지 해제", targetType: "user", targetId: id, targetLabel: u ? u.name : `회원 #${id}` });
  }

  function updateUserProfile(id, { nickname, email }) {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, nickname, email } : u)));
    const u = users.find((u) => u.id === id);
    addLog({ action: "수정", targetType: "user", targetId: id, targetLabel: u ? u.name : `회원 #${id}` });
  }

  function deleteUser(id) {
    const u = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    addLog({ action: "삭제", targetType: "user", targetId: id, targetLabel: u ? u.name : `회원 #${id}` });
  }

  // ---------------- 프로젝트 ----------------
  function updateProjectInfo(id, patch) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    const p = projects.find((p) => p.id === id);
    addLog({ action: "수정", targetType: "project", targetId: id, targetLabel: p ? p.name : `프로젝트 #${id}` });
  }

  function transferLeader(projectId, newLeaderName) {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, leader: newLeaderName } : p)));
    const p = projects.find((p) => p.id === projectId);
    addLog({ action: "팀장 변경", targetType: "project", targetId: projectId, targetLabel: p ? p.name : `프로젝트 #${projectId}` });
  }

  function addProjectMember(projectId, userId) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId && !p.members.includes(userId) ? { ...p, members: [...p.members, userId] } : p))
    );
    const p = projects.find((p) => p.id === projectId);
    addLog({ action: "팀원 추가", targetType: "project", targetId: projectId, targetLabel: p ? p.name : `프로젝트 #${projectId}` });
  }

  function removeProjectMember(projectId, userId) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, members: p.members.filter((m) => m !== userId) } : p))
    );
    const p = projects.find((p) => p.id === projectId);
    addLog({ action: "팀원 방출", targetType: "project", targetId: projectId, targetLabel: p ? p.name : `프로젝트 #${projectId}` });
  }

  function addTask(projectId, task) {
    const newTask = { id: Date.now(), status: "todo", ...task };
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, tasks: [...p.tasks, newTask] } : p)));
    addLog({ action: "태스크 생성", targetType: "task", projectId, targetLabel: task.title });
  }

  function updateTask(projectId, taskId, patch) {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, ...patch } : t)) } : p
      )
    );
    const p = projects.find((p) => p.id === projectId);
    const t = p ? p.tasks.find((t) => t.id === taskId) : null;
    addLog({ action: "태스크 수정", targetType: "task", projectId, targetLabel: t ? t.title : "태스크" });
  }

  function deleteTask(projectId, taskId) {
    const p = projects.find((p) => p.id === projectId);
    const t = p ? p.tasks.find((t) => t.id === taskId) : null;
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, tasks: p.tasks.filter((t) => t.id !== taskId) } : p))
    );
    addLog({ action: "태스크 삭제", targetType: "task", projectId, targetLabel: t ? t.title : "태스크" });
  }

  function attachMaterialToProject(projectId, materialId) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId && !p.materials.includes(materialId) ? { ...p, materials: [...p.materials, materialId] } : p))
    );
    const p = projects.find((p) => p.id === projectId);
    addLog({ action: "자료 연결", targetType: "project", targetId: projectId, targetLabel: p ? p.name : `프로젝트 #${projectId}` });
  }

  function detachMaterialFromProject(projectId, materialId) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, materials: p.materials.filter((m) => m !== materialId) } : p))
    );
  }

  function deleteProject(id) {
    const p = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    addLog({ action: "삭제", targetType: "project", targetId: id, targetLabel: p ? p.name : `프로젝트 #${id}` });
  }

  // ---------------- 자료실 ----------------
  function deleteMaterial(id) {
    const m = materials.find((m) => m.id === id);
    setMaterials((prev) => prev.filter((m) => m.id !== id));
    addLog({ action: "삭제", targetType: "material", targetId: id, targetLabel: m ? m.title : `자료 #${id}` });
  }

  // ---------------- 문의사항 ----------------
  function answerInquiry(id) {
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status: "answered" } : i)));
    const i = inquiries.find((i) => i.id === id);
    addLog({ action: "답변 등록", targetType: "inquiry", targetId: id, targetLabel: i ? i.title : `문의 #${id}` });
  }

  function deleteInquiry(id) {
    const i = inquiries.find((i) => i.id === id);
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    addLog({ action: "삭제", targetType: "inquiry", targetId: id, targetLabel: i ? i.title : `문의 #${id}` });
  }

  // ---------------- 답변 템플릿 ----------------
  function addTemplate(title, content) {
    const newTemplate = { id: Date.now(), title, content };
    setTemplates((prev) => [...prev, newTemplate]);
    addLog({ action: "템플릿 추가", targetType: "template", targetLabel: title });
  }

  function updateTemplate(id, title, content) {
    setTemplates((prev) => prev.map((t) => (t.id === id ? { ...t, title, content } : t)));
    addLog({ action: "템플릿 수정", targetType: "template", targetLabel: title });
  }

  function deleteTemplate(id) {
    const t = templates.find((t) => t.id === id);
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    addLog({ action: "템플릿 삭제", targetType: "template", targetLabel: t ? t.title : "템플릿" });
  }

  const value = {
    users, updateUserStatus, updateUserProfile, deleteUser,
    projects, updateProjectInfo, transferLeader, addProjectMember, removeProjectMember,
    addTask, updateTask, deleteTask, attachMaterialToProject, detachMaterialFromProject, deleteProject,
    materials, deleteMaterial,
    inquiries, answerInquiry, deleteInquiry,
    templates, addTemplate, updateTemplate, deleteTemplate,
    logs, addLog,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
