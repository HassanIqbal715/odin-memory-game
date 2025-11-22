export default function PlayCard({ text, src, id, onClick }) {
  return (
    <button className="play-card" onClick={() => onClick(id)}>
      <div className="play-image-container">
        <img className="play-image" src={src}/>
      </div>
      <div className="play-text">{text}</div>
    </button>
  );
}