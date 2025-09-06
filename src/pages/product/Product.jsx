import React from "react";
import houses from "../../component/card";
import { useNavigate } from "react-router-dom";
import CustomBtn from "../../component/CustomBtn";
import { useSelector } from "react-redux";

const Product = () => {
  const navigate = useNavigate();

  const theme = useSelector((state) => state.theme.mode);

  // create a fun that accept a param
  const handleOpenDetails = (houseID) => navigate(`/Product/${houseID}`);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#333" : " #fff",
      }}
    >
      <div className="container d-flex flex-column mt-5">
        <h1 className="text-left mt-5 text-primary">Our Awesome Home Listen</h1>
        <h2 className="text-left text-primary fw-bold mb-4">Home Listings</h2>

        <div className="row g-4">
          {houses.map((house) => (
            <div
              key={house.id}
              className="col-md-4 col-lg-3"
              onClick={() => handleOpenDetails(house.id)}
            >
              <div className="card shadow-lg border-0 h-100 custom-card">
                {/* House Image */}
                <img
                  src={
                    house.imgUrl ||
                    "https://static.vecteezy.com/system/resources/previews/024/029/752/original/house-icon-clipart-transparent-background-free-png.png"
                  }
                  className="card-img-top"
                  alt={house.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderTopLeftRadius: "0.5rem",
                    borderTopRightRadius: "0.5rem",
                  }}
                />

                {/* Card Body */}
                <div className="card-body text-left">
                  <h5 className="card-title fw-bold">
                    {house.name || "Waiting for name"}
                  </h5>
                  <p className="card-text text-muted">
                    {house.description || "Waiting for description"}
                  </p>
                  <h6 className="text-success fw-bold">
                    {house.price || "$0000"}
                  </h6>
                </div>

                {/* Card Footer */}
                <div className="card-footer bg-white border-0 text-left">
                  <CustomBtn>Buy Now</CustomBtn>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
