import { useEffect } from "react";
import PlayHeaderHeart from "./PlayHeaderHeart";
import PlayHeaderItem from "./PlayHeaderItem";

export default function PlayHeader({ score="0", highScore="0", time }) {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  let formatedTime;

  if (minutes < 10) {
    formatedTime = `0${minutes}:`;
    if (seconds < 10) {
      formatedTime += `0${seconds}`;
    }
    else {
      formatedTime += `${seconds}`;
    }
  }
  else {
    formatedTime = `${minutes}:`;
    if (seconds < 10) {
      formatedTime += `0${seconds}`;
    }
    else {
      formatedTime += `${seconds}`;
    }
  }

  return (
    <div className="play-header">
      <PlayHeaderItem text1="Don't Pick The Same Waifu <3" isSingle={true}/>
      <PlayHeaderHeart time={formatedTime}/>
      <PlayHeaderItem text1="Score&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;" text2="HighScore&nbsp;&nbsp;&nbsp;&nbsp;"
        isSingle={false} score={score} highScore={highScore}/>
    </div>
  );
}