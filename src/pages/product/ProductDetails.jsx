import React from "react";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import houses from "../../component/card";
import { useDispatch, useSelector } from "react-redux";
import "../../App.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [productObj, setProductObj] = useState(null);
  console.log(id);

  const findProductObj = () => {
    const House = houses.find((items) => items.id === parseInt(id));
    if (House) {
      setProductObj(House);
    } else {
      setProductObj(null);
    }
  };

  useEffect(() => {
    findProductObj();
  }, []);

  const theme = useSelector((state) => state.theme.mode);
  //   const dispatch = useDispatch();

  //   console.log(productObj);

  return (
    <div className={theme === "light" ? "lightStyle" : "darkStyle"}>
      <div className="container mt-5">
        {productObj ? (
          <div>
            <div>
              <Link to="/product" className="btn btn-secondary mb-3 mt-5">
                <i class="fa-solid fa-arrow-left"></i>
              </Link>
            </div>
            <img
              src={
                productObj.imgUrl ||
                "https://via.placeholder.com/400x300?text=No+Image"
              }
              alt={productObj.name || "No name"}
              style={{ width: "400px", borderRadius: "10px" }}
            />
            <h5 className="mt-3">{productObj.name || "No name available"}</h5>
            <p>{productObj.description || "No description available"}</p>
            <h6 className="text-success fw-bold">{productObj.price || "$0"}</h6>
          </div>
        ) : (
          <div>
            <h1 className="text-danger text-center ">404</h1>
            <p className="text-danger text-center">Product not found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
