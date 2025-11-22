export default function PlayHeaderItem({
   text1, text2, isSingle, score, highScore 
  }) {
  if (isSingle) {
    return (
      <div className="header-item">{text1}</div>
    );
  }
  else {
    return (
      <div className="header-item">
        <div>{text1}{score}</div>
        <div>{text2}{highScore}</div>
      </div>
    );
  }
}