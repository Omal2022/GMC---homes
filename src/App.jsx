import React from "react";
import CustomBtn from "./component/CustomBtn";
import {
  handleSignUp,
  handleLogin,
  handleReadMore,
  handleBuyNow,
} from "./utils/btnFunction";
import Counter from "./counterApp/Counter";
import Profile from "./pages/about/Profile";
import ContactUs from "./pages/contact/ContactUs";
import NavigationBar from "./component/NavigationBar";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import AboutPage from "./pages/about/AboutPage";
import Services from "./pages/services/Services";
import Product from "./pages/product/Product";
import BlogPage from "./pages/blogs/BlogPage";
import ContactUsNow from "./pages/contact/ContactUsNow";
import ProductDetails from "./pages/product/ProductDetails";

const App = () => {
  return (
    <>
      {/* <div>
        <h1>Welcome to GMC Homes</h1>

        <CustomBtn
          clsName="actionBtn"
          textColor="#f4aeaeff"
          btnFunc={handleSignUp}
        >
          Sign Up
        </CustomBtn>
        <CustomBtn bgColor="blue" btnFunc={handleLogin}>
          Login
        </CustomBtn>
        <CustomBtn btnFunc={handleReadMore}>Read More</CustomBtn>
        <CustomBtn clsName="buyBtn" btnFunc={handleBuyNow}>
          Buy Now
        </CustomBtn>
      </div>
      <Counter></Counter>

      <Profile />

      <ContactUs /> */}

      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Product/:id" element={<ProductDetails />} />
        <Route path="/Blog" element={<BlogPage />} />
        <Route path="/Contact" element={<ContactUs />} />
      </Routes>
    </>
  );
};

export default App;
