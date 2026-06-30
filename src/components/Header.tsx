"use client";

import Link from "next/link";
import "../styles/header.css";
import { routes } from "../navigation/routes";

const Header = () => {
  return (
    <header className="header">
      <nav className="nav">
        {routes.map((route) => (
          <Link
            key={route.path}
            href={route.path}
            className="nav-button"
          >
            {route.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;