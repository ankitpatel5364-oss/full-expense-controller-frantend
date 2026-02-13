import React, { useContext, useEffect, useRef, useState } from "react";
import { Toast } from "primereact/toast";
import { Dialog } from "primereact/dialog";
import NoteContext from "./noteContext";

function AddexpensInput({ onCancel, getExpencData, editData }) {
  const [title, setTitle] = useState("");
  const [discription, setDiscription] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const toast = useRef(null);
  const [deleteData, setDeleteData] = useState(null);
  const [modalVisibal, setModalVisibal] = useState(false);
  const a = useContext(NoteContext);
  const User_id = a.userData?.id;
  const token = localStorage.getItem("token");
  useEffect(() => {
    if (editData) {
      let newDate = editData.date;
      let filterDate = newDate.split("T")[0];
      setDate(filterDate);
      setAmount(editData.amount);
      setTitle(editData.title);
      setDiscription(editData.discription);
      setType(editData.type);
    }
  }, [editData]);

  async function postData() {
    let payload = {
      discription: discription,
      title: title,
      date: date,
      amount: amount,
      type: type,
      id: editData?.id,
      userdata_id: User_id,
    };
    try {
      if (editData) {
        const resp = await fetch("http://localhost:2000/expencdata", {
          method: "put",
          body: JSON.stringify(payload),
          headers: {
            "content-type": "application/json",
            token: token,
          },
        });
        if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
      } else {
        const resp = await fetch("http://localhost:2000/expencdata", {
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
          summary: "Add product",
          detail: "Add successFuly",
          life: 1500,
        });
        setTimeout(() => onCancel(), 1500);
      }
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setAmount("");
      setDate("");
      setTitle("");
      setType("");
      setDiscription("");
      getExpencData();
    }
  }

  async function deleteDataBtn(deleteData) {
    let id = editData.id;
    let obj = { id: id };

    try {
      const resp = await fetch("http://localhost:2000/expencdata", {
        method: "delete",
        body: JSON.stringify(obj),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      });

      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
      toast.current.show({
        severity: "success",
        summary: "Delete",
        detail: "Remove successFuly",
        life: 2000,
      });
      setTimeout(() => getExpencData(), 3000);
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      await getExpencData();
    }
  }

  return (
    <div>
      <Toast ref={toast} position="bottom-center" />
      <Dialog
        header={editData ? "Edit data" : "Add data"}
        visible={true}
        style={{ width: "50vw" }}
        onHide={onCancel}
      >
        <div className="expencInputDiv">
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="expencInput"
            placeholder="Title"
          ></input>
          <input
            value={discription}
            onChange={(e) => {
              setDiscription(e.target.value);
            }}
            className="expencInput"
            placeholder="Discription"
          ></input>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
            className="expencInput"
            placeholder="Date"
          ></input>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
            }}
            className="expencInput"
            placeholder="Amount"
          ></input>
          <input
            value={type}
            onChange={(e) => {
              setType(e.target.value);
            }}
            className="expencInput"
            placeholder="Type"
          ></input>
          <div className="expencAddBtn">
            <button onClick={postData} className="expenceAddBtn">
              Add Expenc
            </button>

            <button className="cancle" onClick={onCancel}>
              cancle
            </button>
            {editData ? (
              <button
                onClick={() => {
                  setDeleteData(editData);
                  setModalVisibal(true);
                }}
                className="expencLiDelete"
              >
                Delete
              </button>
            ) : (
              " "
            )}
          </div>
        </div>

        {modalVisibal && (
          <div className="expencPopapBigdiv">
            <div className="expenc-popap">
              <h3>conform</h3>

              <span>Are you sure ?</span>
              <div>
                <button
                  onClick={() => {
                    setModalVisibal(false);
                    onCancel();
                  }}
                >
                  cancle
                </button>
                <button
                  onClick={() => {
                    deleteDataBtn(deleteData);
                    onCancel();
                    deleteDataBtn();
                  }}
                >
                  ok
                </button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}

export default AddexpensInput;
