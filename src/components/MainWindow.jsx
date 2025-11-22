import { useState } from "react";
import Menu from "./Menu";
import Play from "./Play";
import "../styles/mainmenu.css";

export default function MainMenu() {
  const [activeMenu, setActiveMenu] = useState(0);
  
  if (activeMenu === 0) {
    return (
      <Menu setActiveMenu={setActiveMenu} />
    );
  }
  else if (activeMenu === 1) {
    return (
      <Play setActiveMenu={setActiveMenu} />
    );
  }
}