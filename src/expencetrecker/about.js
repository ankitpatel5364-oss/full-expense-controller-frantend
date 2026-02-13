import React, { useContext } from "react";
import NoteContext from "./noteContext";
function About() {
  const a = useContext(NoteContext);

  return <div>this is about {a.parsUser_id}</div>;
}

export default About;
