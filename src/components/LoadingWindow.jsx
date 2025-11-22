import MenuHeading from "./MenuHeading";
import "../styles/loader.css";

export default function LoadingWindow() {
  return (
    <div className="loading-window">
      <MenuHeading text="Loading..." />
    </div>
  );
}