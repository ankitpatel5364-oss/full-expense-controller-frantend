import React, { useContext } from "react";
import LeaderBoard from "../leaderBoard";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import Login from "./Login";
import { Menubar } from "primereact/menubar";
import { Toast } from "primereact/toast";
import noteContext from "./noteContext";

function Header() {
  const navigate = useNavigate();
  const a = useContext(noteContext);
  const { onlogout } = useContext(noteContext);
  const buy_premium = a.parsUser_id ? JSON.parse(a.parsUser_id) : false;

  const LeaderBoard = () => {
    navigate("/LeaderBoard");
  };
  const Expenc = () => {
    navigate("/Expenc");
  };
  const Admin = () => {
    navigate("/Admin");
  };
  const Login = () => {
    localStorage.removeItem("token");
    navigate("/Login");
    onlogout();
  };

  const BuyPremium = () => {
    navigate("/BuyPremium");
  };
  const items = [
    {
      label: "Menu",
      items: [
        {
          label: (
            <Button style={{display : "block",width:"20vh",margin:"5px" }} onClick={Login} className="headerLeaderBoard">
              LogOut
            </Button>
          ),
        },
        {
          label: (
            <Button style={{display : "block",width:"20vh",margin:"5px" }} onClick={LeaderBoard} className="headerLeaderBoard">
              Leader Board
            </Button>
          ),
        },
        {
          label: (
            <Button style={{display : "block",width:"20vh",margin:"5px" }} onClick={Admin} className="headerLeaderBoard">
              Admin
            </Button>
          ),
        },
        {
          label: (
            <Button style={{display : "block",width:"20vh",margin:"5px" }} onClick={Expenc} className="headerLeaderBoard">
              Expenc
            </Button>
          ),
        },
        !buy_premium && {
          label: (
            <Button style={{display : "block",width:"20vh",margin:"5px" }} onClick={BuyPremium} className="headerLeaderBoard">
              Buy premium
            </Button>
          ),
        },
      ],
    },
  ];

  return (
    <div>
      <div className="headerBigDiv">
        <h2 className="headerHeding">Expenc Trecker</h2>
        <div style={{ marginRight: "150px" }}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/5087/5087579.png"
            alt="Login Logo"
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              backgroundColor: "lightblue",
              padding: "15px",
            }}
          />
        </div>
        <div>
          {buy_premium ? <h4>premium</h4> : ""}
          <Menubar model={items} />
        </div>
      </div>
    </div>
  );
}

export default Header;
