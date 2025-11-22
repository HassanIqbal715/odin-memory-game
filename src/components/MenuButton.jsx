import { useEffect } from "react";
import pinkheart from "../assets/images/icons/pinkheart.svg";

export default function MenuButton({ text, onClick, id, hasLink, a }) {
  const content = (
    <>
      <img className="menu-button-heartL menu-button-heart" src={pinkheart} />
      <img className="menu-button-heartR menu-button-heart" src={pinkheart} />
      <span className="text">{text}</span>
    </>
  );

  if (hasLink) {
    return (
      <a href={a} className="menu-button">
        {content}
      </a>
    );
  }

  return (
    <button className="menu-button" onClick={() => onClick(id)}>
      {content}
    </button>
  );
}
