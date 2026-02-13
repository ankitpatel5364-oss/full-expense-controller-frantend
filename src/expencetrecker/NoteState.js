import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
  const [state, setState] = useState({});

  const s1 = {};
  const onlogin = (data) => {

    setState({ ...s1, userData: data });
    
  };
  const onlogout = () => {
    setState({ ...s1, userData: "" });
  };

  const value = {
    ...state,
    onlogin: onlogin,
    onlogout: onlogout,
  };

  return (
    <NoteContext.Provider value={value}>{props.children}</NoteContext.Provider>
  );
};
export default NoteState;
