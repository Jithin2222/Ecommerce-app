import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-light py-4 mt-5 border-top">
      <Container fluid>
        <Row className="text-center">
          <Col><a href="#">About Us</a></Col>
          <Col><a href="#">Contact</a></Col>
          <Col><a href="#">Terms of Service</a></Col>
          <Col><a href="#">Privacy Policy</a></Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
