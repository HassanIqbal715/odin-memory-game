import { useEffect, useState } from "react";
import PlayCard from "./PlayCard";

export default function PlayBody({ data, rawData, onClick }) {
  return (
    <div className="play-body">
      {data && rawData.map((item, i) => {
        return (<PlayCard key={item.id} text={item.name} src={data[i]} 
          id={item.id} onClick={onClick}/>);
      })}
    </div>
  );
}