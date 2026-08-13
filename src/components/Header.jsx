import { Link } from "react-router-dom";

export default function Header({ completedCount = 0, totalCount = 0 }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/">
          <h1 className="header__title">📋 TaskFlow Dashboard</h1>
        </Link>
        <span className="header__counter">
          {completedCount}/{totalCount} completed
        </span>
      </div>
    </header>
  );
}
