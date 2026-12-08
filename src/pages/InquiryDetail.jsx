import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";
import { inquiryStatusLabel } from "../data/mockData";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

function InquiryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { inquiries, templates, answerInquiry, deleteInquiry } = useData();
  const { showToast } = useToast();

  const inquiry = inquiries.find((q) => q.id === Number(id)) || inquiries[0];
  const [answer, setAnswer] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);

  useEffect(() => {
    setAnswer("");
    setSelectedTemplate("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function handleTemplateSelect(templateId) {
    setSelectedTemplate(templateId);
    const t = templates.find((t) => t.id === Number(templateId));
    if (t) setAnswer(t.content);
  }

  function handleSubmit() {
    if (!answer.trim()) {
      showToast("답변 내용을 입력해주세요.", "danger");
      return;
    }
    answerInquiry(inquiry.id);
    showToast("답변이 등록되었습니다.", "success");
    setShowNotifyModal(true);
  }

  function confirmNotify() {
    showToast(`작성자(${inquiry.author})에게 알림이 전송되었습니다.`, "info");
    setShowNotifyModal(false);
  }

  function handleDelete() {
    deleteInquiry(inquiry.id);
    showToast(`문의가 삭제되었으며, 작성자(${inquiry.author})에게 알림이 전송되었습니다.`, "danger");
    navigate("/inquiries");
  }

  return (
    <>
      <Navbar active="inquiries" />
      <main>
        <span onClick={() => navigate("/inquiries")} style={{ display: "inline-block", fontSize: 15, fontWeight: 700, color: "var(--muted)", marginBottom: 18, cursor: "pointer" }}>
          &larr; 문의사항 목록으로
        </span>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>{inquiry.title}</h1>
          <p style={{ fontSize: 16, color: "var(--muted)" }}>{inquiry.author} · {inquiry.category} · {inquiry.date} · {inquiryStatusLabel[inquiry.status]}</p>
        </div>

        <div className="card">
          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>문의 내용</label>
            <div style={{ padding: "14px 16px", background: "#fafbfc", border: "1px solid var(--border)", borderRadius: 9, fontSize: 16, minHeight: 90, whiteSpace: "pre-wrap" }}>
              {inquiry.content}
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>답변 템플릿 불러오기</label>
            <select
              value={selectedTemplate}
              onChange={(e) => handleTemplateSelect(e.target.value)}
              style={{ width: "100%", padding: "12px 14px", border: "1.5px solid var(--border)", borderRadius: 9 }}
            >
              <option value="">템플릿을 선택하세요</option>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>답변 작성</label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="답변을 입력하세요"
              style={{ width: "100%", padding: "14px 16px", border: "1.5px solid var(--border)", borderRadius: 9, fontSize: 16, minHeight: 100, resize: "vertical" }}
            />
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={handleSubmit} style={{ background: "var(--blue)", color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>
              답변 등록
            </button>
            <button onClick={() => setShowDeleteModal(true)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
              삭제
            </button>
          </div>
        </div>
      </main>

      <ConfirmModal
        open={showDeleteModal}
        title="문의 삭제"
        message={`이 문의사항을 삭제하시겠습니까?\n삭제 시 관리자 비밀번호 확인이 필요합니다.`}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />

      <ConfirmModal
        open={showNotifyModal}
        title="답변 알림"
        message="답변 등록 사실을 작성자에게 알림으로 보내시겠습니까?"
        confirmLabel="예"
        cancelLabel="아니요"
        onConfirm={confirmNotify}
        onCancel={() => setShowNotifyModal(false)}
      />
    </>
  );
}

export default InquiryDetail;
