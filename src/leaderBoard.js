import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./expencetrecker/header";
import { ProgressSpinner } from "primereact/progressspinner";

function LeaderBoard() {
  const [getData, setGetData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getExpencData() {
    setLoading(true);
    try {
      const resp = await fetch(`http://localhost:2000/leaderBoard`, {
        method: "get",
      });
      const data = await resp.json();

      if (data?.length) {
        setGetData(data);
      }
      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getExpencData();
  }, []);

  return (
    <div>
      {loading ? (
        <div className="adminspinner">
          <ProgressSpinner />
        </div>
      ) : (
        <DataTable value={getData} tableStyle={{ minWidth: "50rem" }}>
          <Column field="name" header="Name"></Column>
          <Column field="total_amount" header="Total_Amount"></Column>
        </DataTable>
      )}
    </div>
  );
}

export default LeaderBoard;
