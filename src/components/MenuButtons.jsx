import MenuButton from "./MenuButton";

export default function MenuButtons({ setActiveMenu }) {
  return (
    <div className="menu-buttons-container">
      <MenuButton text="PLAY" onClick={setActiveMenu} id={1} />
      <MenuButton text="GITHUB" a="https://github.com/HassanIqbal715/odin-memory-game" 
        id={2} hasLink={true}/>
      <MenuButton text="API USED" a="https://jikan.moe" id={3} hasLink={true}/>
    </div>
  );
}