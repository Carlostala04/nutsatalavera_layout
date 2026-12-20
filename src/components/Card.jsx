import React, { useState } from "react";
import "../styles/card.css";
export default function Card({
  Icon,
  card_title,
  content,
  bg_color,
  type_card,
  social_link,
}) {
  const renderContent = () => {
    switch (type_card) {
      case "tips":
        return (
          <ul>
            {content.split(",").map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        );
      case "media":
        return <a target="_blank" href={social_link}>{content}</a>;
      default:
        return <p>{content}</p>;
    }
  };
  return (
    <article
      className={`card-container ${type_card}`}
      style={{ backgroundColor: bg_color }}
    >
      <div className="icon-container">{Icon && <Icon />}</div>
      <div className="card-content">
        <h5>{card_title}</h5>
        {renderContent()}
      </div>
    </article>
  );
}
