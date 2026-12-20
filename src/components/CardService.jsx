import React from "react";
import "../styles/card-service.css"
export default function CardService({ Icon, title, description }) {
  return (
    <article className="card-service-container">
      <div className="icon-service-container">{Icon && <Icon/>}</div>

      <div className="card-service-content">
        <h4 className="card-service-title">{title}</h4>
        <p>{description}</p>
      </div>
    </article>
  );
}
