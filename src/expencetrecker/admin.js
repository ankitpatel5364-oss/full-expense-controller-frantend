import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import react, { useEffect, useRef, useState } from "react";
import { ProgressSpinner } from "primereact/progressspinner";
import { InputSwitch } from "primereact/inputswitch";

function Admin() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobail_no, setMobail_no] = useState("");
  const [confirmPassword, setConformPassword] = useState("");
  const [type, setType] = useState("");
  const [id, setId] = useState("");
  const toast = useRef(null);
  const [getData, setGetData] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState("");
  const [checked, setChecked] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setEmail(editData.email);
      setPassword(editData.password);
      setMobail_no(editData.mobail_no);
      setType(editData.type);
      setId(editData.id);
    }
  }, [editData]);

  async function postData() {
    console.log("confirmPassword", confirmPassword);
    if (confirmPassword === password) {
      toast.current.show({
        severity: "error",
        summary: "password is not match",
        life: 2000,
      });
      return;
    } else {
      let payload = {
        name: name,
        mobail_no: mobail_no,
        email: email,
        password: password,
        type: type,
        id: editData?.id,
        Active: checked,
      };
      try {
        if (editData) {
          const resp = await fetch("http://localhost:2000/userdata", {
            method: "put",
            body: JSON.stringify(payload),
            headers: {
              "content-type": "application/json",
              token: token,
            },
          });
          if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
        } else {
          const resp = await fetch("http://localhost:2000/userdata", {
            method: "post",
            body: JSON.stringify(payload),
            headers: {
              "content-type": "application/json",
              token: token,
            },
          });
          if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
          toast.current.show({
            severity: "success",
            summary: "data send successfuly",
            // detail: data.message,
            life: 3000,
          });
        }
      } catch (error) {
        console.error("something went to error", error);
      } finally {
        setConformPassword("");
        setEmail("");
        setName("");
        setPassword("");
        setMobail_no("");
        setType("");
        setEditData("");
        onCancel();
        getExpencData();
      }
    }
  }

  async function getExpencData() {
    setLoading(true);
    try {
      const resp = await fetch(`http://localhost:2000/userdata`, {
        method: "get",
        headers: {
          "content-type": "application/json",
          token: token,
        },
      });
      const data = await resp.json();
      let newvalue = [];
      if (data?.length) {
        data.map((current, i) => {
          if (current.buy_premium !== 1) {
            let notPrimium = {
              ...current,
              buy_premium: "not primium",
            };
            newvalue.push(notPrimium);
          } else if (current.buy_premium == 1) {
            let onlyPrimium = {
              ...current,
              buy_premium: "primium",
            };
            newvalue.push(onlyPrimium);
          } else {
          }
          // if (current.type === null) {
          //   console.log('===========')
          //   let newtype = {
          //     ...current,
          //     type: "user"
          //   };
          //   newvalue.push(newtype);
          // }
        });
        setGetData(newvalue);
      }
      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setLoading(false);
    }
  }

  const onCancel = () => {
    setVisible(false);
    setName("");
    setEmail("");
    setMobail_no("");
    setType("");
    setPassword("");
    setEditData("");
  };

  useEffect(() => {
    getExpencData();
  }, []);
  return (
    <div>
      <Button
        className="AdminAddbutton"
        onClick={() => {
          setVisible(true);
        }}
      >
        Add
      </Button>
      <Dialog
        header="Admin"
        visible={visible}
        style={{ width: "60vw" }}
        onHide={onCancel}
      >
        <div className="AdminBigdiv">
          <Toast ref={toast} position="bottom-center" />
          <div className="AdminInput">
            <input
              className="AdminInputvalue"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
              placeholder="name"
            ></input>
            <input
              className="AdminInputvalue"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="Email"
            ></input>
            <input
              className="AdminInputvalue"
              value={mobail_no}
              onChange={(e) => {
                setMobail_no(e.target.value);
              }}
              placeholder="mobail_no"
            ></input>
            <input
              className="AdminInputvalue"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              placeholder="password"
            ></input>
            {editData ? (
              ""
            ) : (
              <input
                className="AdminInputvalue"
                value={confirmPassword}
                onChange={(e) => {
                  setConformPassword(e.target.value);
                }}
                placeholder="confirmPassword"
              ></input>
            )}
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
              }}
              className="AdminInputvalue"
            >
              <option value="">--select--</option>
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
            <div className="Adminpopapbtn">
              <Button onClick={onCancel}>cancle</Button>
              <Button onClick={postData}>Add user</Button>
              {editData ? (
                <InputSwitch
                  checked={checked}
                  onChange={(e) => setChecked(e.value)}
                />
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      </Dialog>
      {loading ? (
        <div className="adminspinner">
          <ProgressSpinner />
        </div>
      ) : (
        <DataTable
          onRowClick={(e) => {
            setVisible(true);
            setEditData(e.data);
          }}
          value={getData}
          tableStyle={{ minWidth: "50rem" }}
        >
          <Column field="name" header="Name"></Column>
          <Column field="mobail_no" header="Mobail_no"></Column>
          <Column field="email" header="Email"></Column>
          <Column field="type" header="Type"></Column>
          <Column field="buy_premium" header="Buy_premium"></Column>
        </DataTable>
      )}
    </div>
  );
}

export default Admin;
