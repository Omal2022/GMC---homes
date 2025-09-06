import { useState } from "react";
import CustomBtn from "../component/CustomBtn";

import React from "react";

const Counter = () => {
  const [countValue, setCountValue] = useState(2);

  //   handle increase
  const handleIncrement = () => {
    setCountValue(countValue + 1);
  };

  //   handle decrease
  const handleDecrement = () => {
    countValue > 1
      ? setCountValue(countValue - 1)
      : alert("count cannot be less than 1");
  };
  return (
    <div>
      <h1>Welcome to Awsome Counter App</h1>
      <div>
        <h3>Count : {countValue} </h3>
        <CustomBtn btnFunc={handleDecrement} bgColor="red">
          {" "}
          Decrement
        </CustomBtn>
        <CustomBtn btnFunc={handleIncrement} bgColor="green">
          {" "}
          increment
        </CustomBtn>
      </div>
    </div>
  );
};

export default Counter;
