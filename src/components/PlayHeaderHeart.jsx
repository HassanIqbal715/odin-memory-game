import pinkheart from "../assets/images/icons/pinkheart.svg";

export default function PlayHeaderHeart({ time="00:30" }) {
  return (
    <div className="header-heart">
      <img src={pinkheart} className="heart-image"></img>
      <div className="heart-text">{time}</div>
    </div>
  );
}