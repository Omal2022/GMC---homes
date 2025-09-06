import React from "react";
import "/src/CustomBtn.css";

const CustomBtn = ({
  btnFunc,
  bgColor = "black",
  textColor,
  clsName,
  children,
}) => {
  const styles = {
    btn: {
      backgroundColor: bgColor,
      color: textColor || "white",
      padding: "10px 20px",
      margin: "5px",
      borderRadius: "5px",
      border: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <button onClick={btnFunc} style={styles.btn} className={clsName}>
      {children}
    </button>
  );
};

export default CustomBtn;
