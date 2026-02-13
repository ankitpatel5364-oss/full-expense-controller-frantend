import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import React, { useContext, useEffect, useState } from "react";
import NoteContext from "./noteContext";

function BuyPremium() {
  const [modalVisibal, setModalVisibal] = useState(false);
  const [buy_Amount, setBuy_Amount] = useState("");
  const [getData, setGetData] = useState([]);
  const [id, setId] = useState("");
  const a = useContext(NoteContext);
  const User_id = a.userData?.id;
  const token = localStorage.getItem("token");

  async function BuyPremium() {
    let payload = { buy_premium: true, id: id };

    try {
      {
        const resp = await fetch("http://localhost:2000/buyPremium", {
          method: "put",
          body: JSON.stringify(payload),
          headers: {
            "content-type": "application/json",
            token: token,
          },
        });
        if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
      }
    } catch (error) {
      console.error("something went to error", error);
    } finally {
    }
  }
  const cancel = () => {
    setModalVisibal(false);
  };
  const ok = () => {
    setBuy_Amount("");
    cancel();
    BuyPremium();
  };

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

      if (data?.length) {
        data.map((current) => {
          return setId(current.userdata_id);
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
      <div className="Buypremiuminputdiv">
        <input
          className="BuypremiumInput"
          value={buy_Amount}
          onChange={(e) => {
            setBuy_Amount(e.target.value);
          }}
          placeholder="Amount"
        ></input>
        <Button
          className="BuypremiumBtn"
          disabled={!buy_Amount}
          onClick={() => {
            setModalVisibal(true);
          }}
        >
          pay
        </Button>
      </div>
      <div>
        {modalVisibal && (
          <Dialog
            header={"Buy"}
            visible={true}
            style={{ width: "50vw" }}
            onHide={cancel}
          >
            <div>
              <h3>conform</h3>
              <span>Are you sure ?</span>
              <div>
                <Button onClick={cancel}>cancle</Button>
                <Button className="buypremiumok" onClick={ok}>
                  ok
                </Button>
              </div>
            </div>
          </Dialog>
        )}
      </div>
    </div>
  );
}

export default BuyPremium;
