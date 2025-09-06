import React from "react";
import CustomBtn from "../../component/CustomBtn";
import {
  useNavigate,
  useNavigation,
  useNavigationType,
} from "react-router-dom";
import { useSelector } from "react-redux";

const HomePage = () => {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/About");
  };
  const handleStart = () => {
    navigate("/Blog");
  };

  const theme = useSelector((state) => state.theme.mode);

  return (
    <div className={theme === "light" ? "lightStyle" : "darkStyle"}>
      <div className="container mt-5">
        <h1 className="text-primary">Welcome to GMC Homes pages</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum in
          quibusdam suscipit magni <br /> quas doloribus, placeat nihil tempore
          explicabo eius repellendus praesentium consequatur <br /> maxime saepe
          labore. Nihil praesentium culpa sapiente!
        </p>
        <CustomBtn bgColor="blue" btnFunc={handleExplore}>
          Explore More
        </CustomBtn>
        <CustomBtn btnFunc={handleStart}>Start Your Payment</CustomBtn>
      </div>
    </div>
  );
};

export default HomePage;
