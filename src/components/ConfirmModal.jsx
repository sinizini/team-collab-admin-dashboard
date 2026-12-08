import { useState } from "react";
import { useAuth } from "../context/AuthContext";

// 범용 확인 모달
// - 일반 확인/취소 (requirePassword=false)
// - 삭제 시 관리자 비밀번호 재확인 (requirePassword=true)
function ConfirmModal({
  open,
  title,
  message,
  requirePassword = false,
  confirmLabel = "확인",
  cancelLabel = "취소",
  danger = false,
  onConfirm,
  onCancel,
}) {
  const { verifyPassword } = useAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  function handleConfirm() {
    if (requirePassword) {
      if (!password) {
        setError("관리자 비밀번호를 입력해주세요.");
        return;
      }
      if (!verifyPassword(password)) {
        setError("비밀번호가 일치하지 않습니다.");
        return;
      }
    }
    setPassword("");
    setError("");
    onConfirm();
  }

  function handleCancel() {
    setPassword("");
    setError("");
    onCancel();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleConfirm();
  }

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">{title}</div>
        <div className="modal-message">{message}</div>
        {requirePassword && (
          <div style={{ marginTop: 16 }}>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={handleKeyDown}
              placeholder="관리자 비밀번호를 입력하세요"
              className="modal-input"
              autoFocus
            />
            {error && <div className="modal-error">{error}</div>}
          </div>
        )}
        <div className="modal-actions">
          <button className="modal-btn-cancel" onClick={handleCancel}>
            {cancelLabel}
          </button>
          <button className={danger ? "modal-btn-danger" : "modal-btn-confirm"} onClick={handleConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
