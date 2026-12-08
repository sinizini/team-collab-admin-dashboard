import { useState } from "react";
import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

function AnswerTemplates() {
  const { templates, addTemplate, updateTemplate, deleteTemplate } = useData();
  const { showToast } = useToast();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  function handleSubmit() {
    if (!title.trim() || !content.trim()) {
      showToast("템플릿 제목과 내용을 모두 입력해주세요.", "danger");
      return;
    }
    if (editingId) {
      updateTemplate(editingId, title.trim(), content.trim());
      showToast("템플릿이 수정되었습니다.", "success");
    } else {
      addTemplate(title.trim(), content.trim());
      showToast("템플릿이 추가되었습니다.", "success");
    }
    resetForm();
  }

  function handleEdit(t) {
    setEditingId(t.id);
    setTitle(t.title);
    setContent(t.content);
  }

  function confirmDelete() {
    deleteTemplate(deleteTarget.id);
    showToast(`"${deleteTarget.title}" 템플릿이 삭제되었습니다.`, "danger");
    if (editingId === deleteTarget.id) resetForm();
    setDeleteTarget(null);
  }

  return (
    <>
      <Navbar active="templates" />
      <main>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>답변 템플릿</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>자주 쓰는 답변을 템플릿으로 등록하고, 문의 답변 시 불러와 사용할 수 있습니다.</p>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>{editingId ? "템플릿 수정" : "새 템플릿 추가"}</div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>템플릿 제목</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 확인 후 답변 예정"
              style={{ width: "100%", padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16 }}
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>템플릿 내용</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="답변으로 사용할 내용을 입력하세요"
              style={{ width: "100%", padding: "13px 15px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16, minHeight: 100, resize: "vertical" }}
            />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={handleSubmit} style={{ background: "var(--blue)", color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>
              {editingId ? "수정 저장" : "템플릿 추가"}
            </button>
            {editingId && (
              <button onClick={resetForm} style={{ background: "#fff", color: "var(--text)", border: "1.5px solid var(--border)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                취소
              </button>
            )}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 18 }}>전체 템플릿 ({templates.length}개)</div>
          {templates.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: 14 }}>등록된 템플릿이 없습니다.</p>
          ) : (
            templates.map((t) => (
              <div key={t.id} style={{ border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px", marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{t.title}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => handleEdit(t)} style={{ background: "#fff", border: "1.5px solid var(--border)", padding: "7px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                      수정
                    </button>
                    <button onClick={() => setDeleteTarget(t)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "7px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                      삭제
                    </button>
                  </div>
                </div>
                <p style={{ fontSize: 15, color: "var(--muted)", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{t.content}</p>
              </div>
            ))
          )}
        </div>
      </main>

      <ConfirmModal
        open={!!deleteTarget}
        title="템플릿 삭제"
        message={deleteTarget ? `"${deleteTarget.title}" 템플릿을 삭제하시겠습니까?` : ""}
        danger
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

export default AnswerTemplates;
