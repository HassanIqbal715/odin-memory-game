import MenuTitle from "./MenuTitle";
import MenuButtons from "./MenuButtons";
import BGImg from "../assets/images/bg.jpg";

export default function Menu({ setActiveMenu }) {
  function handleClick(id) {
    // document.querySelector(".menu-body").style.transform = "scale(0, 0)";
    // setTimeout(() => {
        return setActiveMenu(id);
    // }, 300);
  }

  return (
    <div className="main-menu" style={{backgroundImage: `url(${BGImg})`}}>
      <div className="menu-body">
        <MenuTitle />
        <MenuButtons setActiveMenu={handleClick} />
      </div>
    </div>
  );
}