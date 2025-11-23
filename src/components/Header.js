import { useNavigate } from "react-router-dom";

export default function Header({ title, back }) {
  const nav = useNavigate();
  return (
    <div className="header">
      {back && (
        <button className="back-btn" onClick={() => nav(-1)}>
          ←
        </button>
      )}
      <span className="header-title">{title}</span>
    </div>
  );
}
