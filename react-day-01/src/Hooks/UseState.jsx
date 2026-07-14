import React, { useState } from "react";

/*const UseState = () => {
  const [count, setCount] = useState(0);

  const inc = () => {
    setCount(count + 10);
  };

  return (
    <div>
      <h2>Count : {count}</h2>
      <button onClick={inc}>Increment</button>
      <h1>This is Use State</h1>
    </div>
  );
};*/

const UseState = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputPassword, setInputPassword] = useState("");

  return (
    <div >
      <input
        type={showPassword ? "text" : "password"}
        value={inputPassword}
        onChange={(e) => setInputPassword(e.target.value)}
        placeholder="Enter Password"
      />
      <button onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? "Hide" : "Show"}
      </button>
      <h1>This is Use State</h1>
    </div>
  );
};


export default UseState;