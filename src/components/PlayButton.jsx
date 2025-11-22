import "../styles/play.css";

export default function PlayButton({ text, onClick, id }) {
  return (
    <button className="play-button" onClick={() => onClick(id)}>{text}</button>
  );
}