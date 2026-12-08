import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogoFull } from "../components/Logo";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(username.trim(), password);
    if (ok) {
      navigate("/dashboard");
    } else {
      setError("관리자 번호 또는 비밀번호가 올바르지 않습니다.");
    }
  }

  return (
    <main style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 24px", minHeight: "100vh" }}>
      <div className="card" style={{ width: "100%", maxWidth: 460, textAlign: "center", padding: "48px 44px 44px" }}>
        <div style={{ marginBottom: 28 }}>
          <LogoFull height={48} showTagline={false} />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Admin Login</h1>
        <p style={{ fontSize: 16, color: "var(--muted)", marginBottom: 32 }}>사이트 관리자 전용 로그인입니다.</p>
        <form onSubmit={handleSubmit}>
          <div style={{ textAlign: "left", marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>관리자 번호</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="관리자 번호를 입력하세요"
              style={{ width: "100%", padding: 13, border: "1.5px solid var(--border)", borderRadius: 9 }}
            />
          </div>
          <div style={{ textAlign: "left", marginBottom: 8 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              style={{ width: "100%", padding: 13, border: "1.5px solid var(--border)", borderRadius: 9 }}
            />
          </div>
          {error && <div className="field-error" style={{ textAlign: "left", marginBottom: 14 }}>{error}</div>}
          <button type="submit" style={{ width: "100%", padding: 14, background: "var(--blue)", color: "#fff", fontWeight: 700, fontSize: 16, border: "none", borderRadius: 9, marginTop: 14 }}>
            로그인
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;
