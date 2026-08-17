import { Link } from "react-router-dom";
import "./Header.scss";

interface HeaderProps {
  isOffline: boolean;
}

function Header({ isOffline }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <span className="header__seal" aria-hidden="true">P</span>
          <span className="header__wordmark">
            <span className="header__title">Postbox</span>
            <span className="header__subtitle">a little place to write things down</span>
          </span>
        </Link>

        <span
          className={`header__status ${isOffline ? "header__status--offline" : "header__status--online"}`}
        >
          <span className="header__status-dot" aria-hidden="true" />
          {isOffline ? "Saved on this device" : "Synced"}
        </span>
      </div>
    </header>
  );
}

export default Header;
