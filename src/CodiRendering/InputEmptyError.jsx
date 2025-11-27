import React, { useState } from "react";

const InputEmptyError = () => {
  const [Input, setInput] = useState("");
  return (
    <div>
      
      Passwor:{" "}
      <input value={Input} onChange={(e) => setInput(e.target.value)} /> <br />

      

      {Input.trim() === "" && <p style={{ color: "red" }}>Input Required</p>}
    </div>
  );
};

export default InputEmptyError;
