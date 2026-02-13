import React, { Children, useContext } from "react";
import { Navigate, replace } from "react-router-dom";
import NoteContext from "./noteContext";

function ProtectedRoute({ children }) {
  const data = useContext(NoteContext)
  const User_id = data.userData?.id
  
  if (!User_id) {
      return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;

