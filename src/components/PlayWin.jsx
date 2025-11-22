import PromptButton from "./PromptButton";

export default function PlayWin({ onClick }) {
  return(
    <div className="prompt-window">
      <p>Congratulations! You have won the game!</p>
      <PromptButton text="RESTART" onClick={onClick}/>
    </div>
  );
}