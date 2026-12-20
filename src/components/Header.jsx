import React from "react";
import "../styles/header.css"
export default function Header() {
  return (
    <header>
      <h4 className="header-title">Maria Anellya</h4>

      <nav className="nav-bar">
        <ul>
          <li>
            <a href="#servicios">Servicios</a>
          </li>
          <li>
            <a href="#sobre-mi">Sobre mi</a>
          </li>
          <li>
            <a href="#trabajo">Donde trabajo</a>
          </li>
        </ul>
      </nav>

      <a className="btn-write" href="#escribir">Escribeme</a>
    </header>
  );
}
