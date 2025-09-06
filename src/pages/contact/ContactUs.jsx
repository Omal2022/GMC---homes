import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import React, { useState, useEffect } from "react";
import CustomBtn from "../../component/CustomBtn";
import IDcard from "../../component/IDcard";

const ContactUs = () => {
  const [formInput, setFormInput] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // const clearForm = () => {
  //   setFormInput({
  //     email: "",
  //     name: "",
  //     phone: "",
  //   });
  // };

  // handle SubmitEvent
  // const handleSubmit = () => {
  //   // create an object to hold the form data
  //   const formData = {
  //     ...formInput,
  //     //   input1:formInput.email - use this also
  //   };
  //   console.log("form submitted with data", formData);

  //   clearForm();
  // };

  // Store all submitted entries
  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    // const name = e.target.name;
    // const value = e.target.value;
    setFormInput({ ...formInput, [e.target.name]: e.target.value });
    // console.log(formInput);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formInput);
    setSubmissions([...submissions, formInput]);
    setFormError(validateForm(formInput));
    setIsSubmit(true);
    clearForm();
  };

  const clearForm = () => {
    setFormInput({ name: "", email: "", phone: "" });
  };

  // lets validate the form
  const [formError, setFormError] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);

  useEffect(() => {
    if (Object.keys(formError).length === 0 && isSubmit) console.log(formInput);
  }, [formError]);

  const validateForm = (value) => {
    const error = {};
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!value.name) {
      error.name = "usernmae is required";
    }
    if (!value.email) {
      error.email = "email is required";
    } else if (!regex.test(value.email)) {
      error.email = "This is not a valid email";
    }
    if (!value.phone) {
      error.phone = "Input your number";
    } else if (!value.phone.length > 11) {
      error.phone = "Number is more than 11";
    } else if (!value.phone.length < 11) {
      error.phone = "Number is more than 11";
    }

    return error(!false);
  };

  return (
    <>
      <div className="container mt-5">
        <h1 className="text-center text-primary mb-5">Contact Us Today!</h1>

        <div>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>UserName</Form.Label>
            <p>{formError.name}</p>
            <Form.Control
              type="name"
              name="name"
              placeholder="Enter yout full name"
              value={formInput.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <p>{formError.email}</p>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter email"
                value={formInput.email} // using this to take the value
                onChange={handleChange} // using this to update the the state that was empty
              />
              <Form.Text className="text-muted">
                We'll never share your email with anyone else.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3" controlId="phone">
              <Form.Label>Phone number</Form.Label>
              <p>{formError.phone}</p>
              <Form.Control
                type="tel"
                name="phone"
                placeholder="Enter your phone digit"
                value={formInput.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <CustomBtn variant="primary" type="submit">
              {" "}
              Submit
            </CustomBtn>
          </Form>
        </div>
      </div>

      {/* <IDcard props/> */}
      <div className="container mt-4">
        {submissions.map((items, index) => (
          <IDcard
            key={index}
            username={items.name}
            useremail={items.email}
            userphone={items.phone}
          />
        ))}
      </div>

      {/* <IDcard name={formInput.name} email={formInput.email} /> */}
    </>
  );
};

export default ContactUs;
