import { useState, useEffect } from "react";
import { getData } from "../utils/utils";
import BGImg from "../assets/images/bg.jpg";
import PlayButton from "./PlayButton";
import PlayBody from "./PlayBody";
import LoadingWindow from "./LoadingWindow";
import PlayHeader from "./PlayHeader";
import PlayWin from "./PlayWin";

export default function Play({ setActiveMenu }) {
  const [data, setData] = useState([]);
  const [clicked, setClicked] = useState([]);
  const [highScore, setHighScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [randomData, setRandomData] = useState([]);
  const [winGame, setWinGame] = useState(false);

  const rawData = [
    { name: "Oshino Shinobu", id: "23602" },
    { name: "Senjougahara Hitagi", id: "22037" },
    { name: "Hanekawa Tsubasa", id: "22055" },
    { name: "Mayoi Hachikuji", id: "22052" },
    { name: "Kanbaru Suruga", id: "22054" },
    { name: "Sengoku Nadeko", id: "22050" },
    { name: "Araragi Karen", id: "24194" },
    { name: "Ononoki Yotsgui", id: "57499"}
  ];
  
  useEffect (() => {
    async function loadData() {
      let temp = await getData(rawData);
      if (temp)
        setData(temp);
    }
    loadData();

    return () => setData([]);
  }, []);
  
  useEffect(() => {
    const key = setInterval(() => {
      setTimeElapsed(timeElapsed => timeElapsed + 1);
    }, 1000);
    return () => clearInterval(key);
  }, []);

  useEffect(() => {
    if (data.length == rawData.length)
      setRandomData(randomizeData());
      setTimeElapsed(0);
  }, [data]);

  useEffect(() => {
    setRandomData(randomizeData());  
  }, [clicked]);

  function randomizeData() {
    let indices = Array.from({ length: rawData.length }, (_, i) => i);
    let tempRawData = [];
    let tempData = [];
    for (let i = 0; i < 8; i++) {
      let index = indices[Math.floor(Math.random() * indices.length)];
      tempRawData.push(rawData[index]);
      tempData.push(data[index]);
      indices = indices.filter((ind) => ind != index);
    }
    return [tempRawData, tempData];
  }

  function handleClick(id) {
    if (clicked.includes(id) || clicked.length == rawData.length) {
      resetGame();
    }
    else {
      setClicked([...clicked, id]);
    }
  }

  function resetWin() {
    resetGame();
    setWinGame(false);
  }

  function resetGame() {
    setHighScore(prev => Math.max(prev, clicked.length));
    setClicked([]);
    setTimeElapsed(0);
  }

  let score = clicked.length;

  if (clicked.length === rawData.length) {
    resetGame();
    setWinGame(true);
  }

  if (data.length === rawData.length) {
    return (
      <div className="main-menu" style={{backgroundImage: `url(${BGImg})`}}>
        <div className="shadow"></div>
        <PlayButton text="BACK" onClick={setActiveMenu} id={0}/>
        {winGame == true && 
          <>
            <div className="shadow z100"></div>
            <PlayWin onClick={resetWin} />
          </>
        }
        {winGame == false && 
          <div className="play-container">
            <PlayHeader score={score} highScore={highScore} time={timeElapsed} />
            <PlayBody data={randomData[1]} rawData={randomData[0]} 
              onClick={handleClick} />
          </div>
        }
      </div>
    );
  }
  else {
    return (
      <LoadingWindow data={data} />
    );
  }
}