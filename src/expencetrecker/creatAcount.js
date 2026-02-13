import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";

function CreatAcount() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobail_no, setMobail_no] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setConformPassword] = useState("");
  const toast = useRef(null);

  const navigate = useNavigate();
  const login = () => {
    navigate("/login");
  };

  async function postData() {
    let payload = {
      name: name,
      mobail_no: mobail_no,
      email: email,
      password: password,
    };

    try {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(email)) {
        toast.current.show({
          severity: "error",
          summary: " error",
          detail: "Invalid Email (Use @ and .)mandatory",
          life: 3000,
        });
        return;
      }

      if (password.length < 6) {
        toast.current.show({
          severity: "error",
          summary: " error",
          detail: "must requeired  6 dijit password",
          life: 3000,
        });
        return;
      }
      if (password !== conformPassword) {
        toast.current.show({
          severity: "error",
          summary: " error",
          detail: "comformPassword not match",
          life: 3000,
        });
        return;
      }
      const resp = await fetch("http://localhost:2000/userdata", {
        method: "post",
        body: JSON.stringify(payload),
        headers: {
          "content-type": "application/json",
        },
      });
      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);

      toast.current.show({
        severity: "success",
        summary: "Success",
        detail: "Message Content",
        life: 3000,
      });
    } catch (error) {
      console.error("something went to error", error);
    } finally {
      setName("");
      setEmail("");
      setMobail_no("");
      setPassword("");
      setConformPassword("");
    }
  }
  return (
    <div className="creatBigdiv">
      <Toast ref={toast} position="bottom-center" />
      <button onClick={login} className="creatLogin">
        Login
      </button>
      <div className="creatinput">
        <h1 className="creatHeading">creat Acount</h1>
        <input
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          type="text"
          className="creatInputText"
          placeholder="name"
        ></input>
        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="text"
          className="creatInputText"
          placeholder="Email"
        ></input>
        <input
          value={mobail_no}
          onChange={(e) => {
            setMobail_no(e.target.value);
          }}
          type="number"
          className="creatInputText"
          placeholder="number"
        ></input>
        <input
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          type="number"
          className="creatInputText"
          placeholder="password"
        ></input>
        <input
          value={conformPassword}
          onChange={(e) => {
            setConformPassword(e.target.value);
          }}
          type="number"
          className="creatInputText"
          placeholder="conform password"
        ></input>

        <Button
          className="creatacountbtn"
          severity="info"
          size="small"
          disabled={
            !name || !conformPassword || !password || !mobail_no || !email
          }
          onClick={postData}
        >
          creatAcount
        </Button>
      </div>
    </div>
  );
}

export default CreatAcount;
