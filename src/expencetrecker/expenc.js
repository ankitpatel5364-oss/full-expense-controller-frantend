import React, { useContext, useEffect, useRef, useState } from "react";
import { Toast } from "primereact/toast";
import AddexpensInput from "./addexpensInput";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import NoteContext from "./noteContext";

function Expenc() {
  const [getData, setGetData] = useState([]);
  const toast = useRef(null);
  const [modalVisibalInput, setModalVisibalInput] = useState(false);
  const [total, setTotal] = useState(0);
  const [editData, setEditData] = useState("");
  const a = useContext(NoteContext);
  const User_id = a.userData?.id;
  const token = localStorage.getItem("token");
  
  // sent id backend with get method
  async function getExpencData() {
    try {
      const resp = await fetch(`http://localhost:2000/expencdata/${User_id}`, {
        method: "get",
        headers: {
          "content-type": "application/json",
          token: token,
        },
      });

      const data = await resp.json();
      let onlydate = 0;
      if (data?.length) {
        setGetData(data);
        let Total = 0;
        data.map((current) => {
          Total += current.amount;

          return setTotal(Total);
        });
      }
      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
    } catch (error) {
      console.log("something went wrong", error);
    }
  }

  useEffect(() => {
    getExpencData();
  }, []);

  return (
    <div>
      <Toast ref={toast} position="bottom-center" />

      <div className="expenceTotalAmount">
        <h3>Total = {total}</h3>

        <button
          onClick={() => {
            setModalVisibalInput(true);
          }}
          className="expencAddData"
        >
          Add expenc
        </button>
      </div>

      <DataTable
        value={getData}
        tableStyle={{ minWidth: "50rem" }}
        onRowClick={(e) => {
          setEditData(e.data);
          setModalVisibalInput(true);
        }}
      >
        <Column field="discription" header="Discription"></Column>
        <Column
          field="date"
          header="Date"
          body={(item) => item.date.split("T")[0]}
        ></Column>
        <Column field="title" header="Title"></Column>
        <Column field="type" header="Type"></Column>
        <Column field="amount" header="Amount"></Column>
      </DataTable>

      {modalVisibalInput && (
        <AddexpensInput
          getExpencData={getExpencData}
          editData={editData}
          onCancel={() => {
            setModalVisibalInput(false);
            setEditData(null);
          }}
        />
      )}
    </div>
  );
}

export default Expenc;
