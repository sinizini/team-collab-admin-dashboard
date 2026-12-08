import { Link, useNavigate } from "react-router-dom";
import { LogoIcon } from "./Logo";
import { useAuth } from "../context/AuthContext";

function Navbar({ active }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="nav">
      <Link className="brand" to="/dashboard">
        <LogoIcon size={30} />
        오합지졸.io <span className="tag">Admin</span>
      </Link>
      <div className="menu">
        <Link className={active === "users" ? "active" : ""} to="/users">회원 관리</Link>
        <Link className={active === "projects" ? "active" : ""} to="/projects">프로젝트 관리</Link>
        <Link className={active === "materials" ? "active" : ""} to="/materials">자료실 관리</Link>
        <Link className={active === "inquiries" ? "active" : ""} to="/inquiries">문의사항</Link>
        <Link className={active === "templates" ? "active" : ""} to="/templates">답변 템플릿</Link>
      </div>
      <button className="logout" onClick={handleLogout}>로그아웃</button>
    </nav>
  );
}

export default Navbar;
