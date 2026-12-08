import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";
import { userStatusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

const HISTORY_PAGE_SIZE = 5;

function ValueBox({ children }) {
  return (
    <div style={{ padding: "13px 15px", background: "#fafbfc", border: "1px solid var(--border)", borderRadius: 9, fontSize: 16 }}>
      {children}
    </div>
  );
}

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, updateUserStatus, updateUserProfile, deleteUser } = useData();
  const { showToast } = useToast();

  const user = users.find((u) => u.id === Number(id)) || users[0];

  const [newPassword, setNewPassword] = useState("");
  const [nickname, setNickname] = useState(user.nickname);
  const [email, setEmail] = useState(user.email);
  const [historyPage, setHistoryPage] = useState(1);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);

  useEffect(() => {
    setNickname(user.nickname);
    setEmail(user.email);
    setNewPassword("");
    setHistoryPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const totalHistoryPages = Math.max(1, Math.ceil(user.loginHistory.length / HISTORY_PAGE_SIZE));
  const historyItems = user.loginHistory.slice((historyPage - 1) * HISTORY_PAGE_SIZE, historyPage * HISTORY_PAGE_SIZE);

  function handleDelete() {
    deleteUser(user.id);
    showToast(`"${user.name}" 님의 계정이 삭제되었습니다.`, "danger");
    navigate("/users");
  }

  function handlePasswordChange() {
    if (!newPassword.trim()) {
      showToast("새 비밀번호를 입력해주세요.", "danger");
      return;
    }
    showToast("비밀번호가 변경되었습니다.", "success");
    setNewPassword("");
  }

  function handleSaveProfile() {
    updateUserProfile(user.id, { nickname, email });
    showToast("저장되었습니다.", "success");
    setShowNotifyModal(true);
  }

  function confirmSendNotify() {
    showToast("관련자에게 알림이 전송되었습니다.", "info");
    setShowNotifyModal(false);
  }

  function cancelSendNotify() {
    setShowNotifyModal(false);
  }

  function handleToggleSuspend() {
    setShowSuspendModal(true);
  }

  function confirmToggleSuspend() {
    const nextStatus = user.status === "suspended" ? "active" : "suspended";
    updateUserStatus(user.id, nextStatus);
    showToast(nextStatus === "suspended" ? `"${user.name}" 님의 계정이 정지되었습니다.` : `"${user.name}" 님의 계정 정지가 해제되었습니다.`, nextStatus === "suspended" ? "danger" : "success");
    setShowSuspendModal(false);
  }

  return (
    <>
      <Navbar active="users" />
      <main>
        <span onClick={() => navigate("/users")} style={{ display: "inline-block", fontSize: 15, fontWeight: 700, color: "var(--muted)", marginBottom: 18, cursor: "pointer" }}>
          &larr; 회원 목록으로
        </span>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>
            {user.name} 님{" "}
            <span className={`badge ${user.status === "suspended" ? "badge-suspended" : "badge-active"}`} style={{ verticalAlign: "middle", marginLeft: 8 }}>
              {userStatusLabel[user.status]}
            </span>
          </h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>가입일 {user.joined}</p>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px", marginBottom: 22 }}>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>이름</label>
              <ValueBox>{user.name}</ValueBox>
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>닉네임</label>
              <input value={nickname} onChange={(e) => setNickname(e.target.value)} style={{ width: "100%", padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16 }} />
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>아이디</label>
              <ValueBox>{user.username}</ValueBox>
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>이메일</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16 }} />
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>가입일</label>
              <ValueBox>{user.joined}</ValueBox>
            </div>
          </div>
          <button onClick={handleSaveProfile} style={{ background: "var(--blue)", color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", marginBottom: 30 }}>
            정보 저장
          </button>

          <div style={{ marginBottom: 22, paddingTop: 6, borderTop: "1px solid var(--border)" }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, margin: "22px 0 8px" }}>비밀번호 수정</label>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="새 비밀번호를 입력하세요"
                style={{ flex: 1, padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16 }}
              />
              <button onClick={handlePasswordChange} style={{ background: "var(--blue)", color: "#fff", padding: "0 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>
                변경
              </button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setShowDeleteModal(true)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
              회원 삭제
            </button>
            <button
              onClick={handleToggleSuspend}
              style={{
                background: user.status === "suspended" ? "var(--blue)" : "#fff",
                color: user.status === "suspended" ? "#fff" : "var(--danger)",
                border: user.status === "suspended" ? "none" : "1.5px solid var(--danger-tint)",
                padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer",
              }}
            >
              {user.status === "suspended" ? "정지 해제" : "계정 정지"}
            </button>
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>최근 로그인 이력</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "10px 12px", borderBottom: "1.5px solid var(--border)" }}>날짜</th>
                <th style={{ textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "10px 12px", borderBottom: "1.5px solid var(--border)" }}>시간</th>
                <th style={{ textAlign: "left", fontSize: 14, color: "var(--muted)", padding: "10px 12px", borderBottom: "1.5px solid var(--border)" }}>접속 IP</th>
              </tr>
            </thead>
            <tbody>
              {historyItems.map((h, idx) => (
                <tr key={idx}>
                  <td style={{ padding: "12px", borderBottom: "1px solid var(--border)" }}>{h.date}</td>
                  <td style={{ padding: "12px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{h.time}</td>
                  <td style={{ padding: "12px", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>{h.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }}>
            <button className="pagination-btn" disabled={historyPage === 1} onClick={() => setHistoryPage(historyPage - 1)}>‹</button>
            {Array.from({ length: totalHistoryPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className="pagination-btn"
                onClick={() => setHistoryPage(n)}
                style={{ fontWeight: n === historyPage ? 800 : 600, background: n === historyPage ? "var(--blue)" : "#fff", color: n === historyPage ? "#fff" : "var(--text)" }}
              >
                {n}
              </button>
            ))}
            <button className="pagination-btn" disabled={historyPage === totalHistoryPages} onClick={() => setHistoryPage(historyPage + 1)}>›</button>
          </div>
        </div>
      </main>

      <ConfirmModal
        open={showDeleteModal}
        title="회원 삭제"
        message={`"${user.name}" 님을 정말 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.`}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />

      <ConfirmModal
        open={showSuspendModal}
        title={user.status === "suspended" ? "정지 해제" : "계정 정지"}
        message={user.status === "suspended" ? `"${user.name}" 님의 계정 정지를 해제하시겠습니까?` : `"${user.name}" 님의 계정을 정지하시겠습니까?`}
        confirmLabel={user.status === "suspended" ? "정지 해제" : "정지"}
        danger={user.status !== "suspended"}
        onConfirm={confirmToggleSuspend}
        onCancel={() => setShowSuspendModal(false)}
      />

      <ConfirmModal
        open={showNotifyModal}
        title="변경사항 알림"
        message="정보 변경사항을 관련자에게 알림으로 보내시겠습니까?"
        confirmLabel="예"
        cancelLabel="아니요"
        onConfirm={confirmSendNotify}
        onCancel={cancelSendNotify}
      />
    </>
  );
}

export default UserDetail;
