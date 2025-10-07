import { RiMenuFold3Fill } from "react-icons/ri";
import {
  MdDashboardCustomize,
  MdOutlineInventory,
  MdOutlineBookmarkAdd,
} from "react-icons/md";
import { GiBirdCage, GiRabbit, GiExpense, GiTakeMyMoney } from "react-icons/gi";
import { LiaSignOutAltSolid } from "react-icons/lia";
import { useState } from "react";
const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="navbar-container">
      <img src="/logo.png" alt="" className="nav-logo" />
      <div className="nav-menu-container">
        <RiMenuFold3Fill
          onClick={() => setShowMenu((prev) => !prev)}
          className="menu-icon"
        />
        <div
          className={
            showMenu
              ? "show nav-menu-items-container"
              : "nav-menu-items-container"
          }
        >
          <li className="nav-item">
            <MdDashboardCustomize /> Homepage
          </li>
          <li className="nav-item">
            <GiBirdCage /> Housing
          </li>
          <li className="nav-item">
            <GiRabbit /> Profile
          </li>
          <li className="nav-item">
            <GiTakeMyMoney /> Income
          </li>
          <li className="nav-item">
            <GiExpense /> Expense
          </li>
          <li className="nav-item">
            <MdOutlineBookmarkAdd /> Appointment
          </li>
          <li className="nav-item">
            <MdOutlineInventory /> Inventory
          </li>
          <li className="nav-item">
            <LiaSignOutAltSolid /> Sign Out
          </li>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
