import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ConfirmModal from "../components/ConfirmModal";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";

function ValueBox({ children, style }) {
  return (
    <div style={{ padding: "13px 15px", background: "#fafbfc", border: "1px solid var(--border)", borderRadius: 9, fontSize: 16, ...style }}>
      {children}
    </div>
  );
}

function FilePreview({ version }) {
  if (version.previewType === "image") {
    return (
      <img
        src={version.previewUrl}
        alt={version.fileName}
        style={{ width: "100%", maxHeight: 360, objectFit: "cover", borderRadius: 10, border: "1px solid var(--border)" }}
      />
    );
  }
  const icon = version.previewType === "pdf" ? "📄" : "📁";
  return (
    <div
      style={{
        width: "100%", height: 220, borderRadius: 10, border: "1px solid var(--border)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: "#fafbfc", gap: 10,
      }}
    >
      <span style={{ fontSize: 48 }}>{icon}</span>
      <span style={{ fontSize: 14, color: "var(--muted)", fontWeight: 600 }}>미리보기를 지원하지 않는 파일 형식입니다</span>
    </div>
  );
}

function MaterialDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { materials, deleteMaterial } = useData();
  const { showToast } = useToast();

  const material = materials.find((m) => m.id === Number(id)) || materials[0];
  const sortedVersions = [...material.versions].sort((a, b) => b.version - a.version);

  const [selectedVersion, setSelectedVersion] = useState(sortedVersions[0].version);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    setSelectedVersion(sortedVersions[0].version);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const currentVersion = material.versions.find((v) => v.version === selectedVersion) || sortedVersions[0];

  function handleDelete() {
    deleteMaterial(material.id);
    showToast(`"${material.title}" 자료가 삭제되었으며, 업로더(${currentVersion.uploader})에게 알림이 전송되었습니다.`, "danger");
    navigate("/materials");
  }

  function handleDownload() {
    showToast(`"${currentVersion.fileName}" 다운로드를 시작합니다. (프로토타입)`, "info");
  }

  return (
    <>
      <Navbar active="materials" />
      <main>
        <span onClick={() => navigate("/materials")} style={{ display: "inline-block", fontSize: 15, fontWeight: 700, color: "var(--muted)", marginBottom: 18, cursor: "pointer" }}>
          &larr; 자료실 목록으로
        </span>
        <div style={{ marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>{material.title}</h1>
            <p style={{ fontSize: 16, color: "var(--muted)" }}>{material.project} · {currentVersion.uploader} · {currentVersion.date}</p>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6, color: "var(--muted)" }}>버전 선택</label>
            <select
              value={selectedVersion}
              onChange={(e) => setSelectedVersion(Number(e.target.value))}
              style={{ padding: "10px 14px", border: "1.5px solid var(--border)", borderRadius: 9, fontWeight: 700 }}
            >
              {sortedVersions.map((v) => (
                <option key={v.version} value={v.version}>
                  v{v.version}{v.version === sortedVersions[0].version ? " (최신)" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="card">
          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>미리보기</label>
            <FilePreview version={currentVersion} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px", marginBottom: 22 }}>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>프로젝트</label>
              <ValueBox>{material.project}</ValueBox>
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>업로더</label>
              <ValueBox>{currentVersion.uploader}</ValueBox>
            </div>
          </div>

          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>내용</label>
            <ValueBox style={{ minHeight: 80, whiteSpace: "pre-wrap" }}>{currentVersion.content}</ValueBox>
          </div>

          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>첨부파일 (v{currentVersion.version})</label>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", border: "1px solid var(--border)", borderRadius: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>{currentVersion.fileName}</span>
              <button onClick={handleDownload} style={{ background: "var(--blue)", color: "#fff", padding: "10px 18px", borderRadius: 9, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
                다운로드
              </button>
            </div>
          </div>

          <button onClick={() => setShowDeleteModal(true)} style={{ background: "#fff", color: "var(--danger)", border: "1.5px solid var(--danger-tint)", padding: "12px 22px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            자료 삭제
          </button>
        </div>
      </main>

      <ConfirmModal
        open={showDeleteModal}
        title="자료 삭제"
        message={`"${material.title}" 자료를 삭제하시겠습니까? (전체 버전이 함께 삭제됩니다)\n삭제 시 관리자 비밀번호 확인이 필요합니다.`}
        requirePassword
        danger
        confirmLabel="삭제"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
}

export default MaterialDetail;
