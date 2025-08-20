import React from "react";
import { Container } from "react-bootstrap";

function HeroSection() {
  return (
    <div
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1600431972041-fb45a99be8e6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "300px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Container fluid className="text-center">
        <h1 className="fw-bold bg-dark bg-opacity-50 p-3 rounded">
          Welcome to Book Haven
        </h1>
      </Container>
    </div>
  );
}

export default HeroSection;
