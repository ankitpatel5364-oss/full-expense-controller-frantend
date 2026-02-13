import logo from "./logo.svg";
import { Route, Routes, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import CreatAcount from "./expencetrecker/creatAcount";
import Login from "./expencetrecker/Login";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import Expenc from "./expencetrecker/expenc";
import AddexpensInput from "./expencetrecker/addexpensInput";
import LeaderBoard from "./leaderBoard";
import Header from "./expencetrecker/header";
import BuyPremium from "./expencetrecker/BuyPremium";
import { useContext, useEffect, useState } from "react";
import ProtectedRoute from "./expencetrecker/ProtectedRoute";
import Admin from "./expencetrecker/admin";
import About from "./expencetrecker/about";
import NoteContext from "./expencetrecker/noteContext";
import { ProgressSpinner } from "primereact/progressspinner";
function App() {
  const [loading, setLoading] = useState(true);
  const a = useContext(NoteContext);
  const User_id = a.userData?.id;
  const location = useLocation();
  const navigate = useNavigate();
  const onHeaderRoutes = ["/signup", "/login"];
  const hideHeader = onHeaderRoutes.includes(location.pathname);
  const token = localStorage.getItem("token");
  const { onlogin } = useContext(NoteContext);

  async function getUserInfo() {
    try {
      const resp = await fetch("http://localhost:2000/getinfo", {
        method: "get",
        headers: {
          "content-type": "application/json",
          token: token,
        },
      });
      if (!resp.ok) throw new Error(`HTTP error! status : ${resp.status}`);
      const data = await resp.json();
      onlogin(data[0]);
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      getUserInfo();
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <div>
      {loading ? (
        <div className="adminspinner">
          <ProgressSpinner />
        </div>
      ) : (
        <>
          {!hideHeader && <Header />}
          {/* <ProtectedRoute>
            <Header />
          </ProtectedRoute> */}
          <Routes>
            <Route path="/signup" element={<CreatAcount />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/Admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/Expenc"
              element={
                <ProtectedRoute>
                  <Expenc />
                </ProtectedRoute>
              }
            />
            <Route
              path="/BuyPremium"
              element={
                <ProtectedRoute>
                  <BuyPremium />
                </ProtectedRoute>
              }
            />
            <Route
              path="/LeaderBoard"
              element={
                <ProtectedRoute>
                  <LeaderBoard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </>
      )}
    </div>
  );
}

export default App;
