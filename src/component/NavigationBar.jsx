import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { toogleTheme } from "../redux/reducers/themeSlice";

const NavigationBar = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  return (
    <Navbar expand="lg" className="bg-dark navbar-dark">
      <Container>
        <Navbar.Brand href="#home">GMC - Homes</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link to="/" as={Link}>
              Home
            </Nav.Link>
            <Nav.Link to="About" as={Link}>
              About
            </Nav.Link>
            <Nav.Link to="Service" as={Link}>
              Services
            </Nav.Link>
            <Nav.Link to="Product" as={Link}>
              Product
            </Nav.Link>
            <Nav.Link to="Blog" as={Link}>
              Blogs
            </Nav.Link>
            <Nav.Link to="Contact" as={Link}>
              {" "}
              Contact
            </Nav.Link>
            <NavDropdown title="More" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Downlaod</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Gallery</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">
                Appointment
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>

          <Form.Check // prettier-ignore
            type="switch"
            id="custom-switch"
            label="Theme"
            className="text-white"
            checked={theme === "dark"}
            onChange={() => dispatch(toogleTheme())}
          />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
