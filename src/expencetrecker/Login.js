import React, { useContext, useEffect, useRef, useState } from "react";
import CreatAcount from "./creatAcount";
import { Await, data, useNavigate } from "react-router-dom";
import { Toast } from "primereact/toast";
import NoteContext from "./noteContext";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const toast = useRef(null);
  const [buy_premium, setBuy_premium] = useState("");
  const token = localStorage.getItem("token");
  const { onlogin } = useContext(NoteContext);
  const singup = () => {
    navigate("/signup");
  };
  const Expenc = () => {
    navigate("/Expenc");
  };

  async function loginAcount() {
    let payload = { email: email, password: password };
    try {
      {
        const resp = await fetch("http://localhost:2000/loginApp", {
          method: "post",
          body: JSON.stringify(payload),
          headers: {
            "content-type": "application/json",
            
          },
        });
        const data = await resp.json();
        const userData = data.rows;
        onlogin(userData);

        const token = data.token;

        if (data.success == "true") {
          toast.current.show({
            severity: "success",
            summary: "Success",
            detail: data.message,
            life: 2000,
          });
          localStorage.setItem("token", token);
          Expenc();
        } else {
          toast.current.show({
            severity: "error",
            summary: "error",
            detail: data.message,
            life: 3000,
          });
        }

        if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status} `);
      }
    } catch (error) {
      console.error("something went to error", error);
    } finally {
      setEmail("");
      setPassword("");
    }
  }

  return (
    <div className="loginMancontener">
      <Toast ref={toast} position="bottom-center" />
      <h1 className="loginlogo">Login</h1>
      <div className="loginInput">
        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="text"
          className="loginInputtext"
          placeholder="Email"
        ></input>
        <input
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          type="number"
          className="loginInputtext"
          placeholder="password"
        ></input>
        <div className="loginBtn">
          <button onClick={loginAcount} className="loginbtn">
            Login
          </button>
        </div>
      </div>
      <h4 className="loginForgot">forgot your password ?</h4>
      <button onClick={singup} className="singUpBtn">
        sing up
      </button>
    </div>
  );
}

export default Login;
