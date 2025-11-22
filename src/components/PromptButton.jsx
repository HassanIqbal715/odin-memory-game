export default function PromptButton({ text, onClick }) {
  return(
    <button className="prompt-button" onClick={onClick}>{text}</button>
  );
}