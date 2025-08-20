import React from "react";
import { Container, Card, CardGroup } from "react-bootstrap";

const books = [
  { title: "The Time Traveler's Wife", price: "$19.99" },
  { title: "Pride and Prejudice", price: "$14.99" },
  { title: "Gone Girl", price: "$18.99" },
];

function NewArrivals() {
  return (
    <Container fluid className="my-5">
      <h2 className="mb-4 fw-bold">New Arrivals</h2>
      <CardGroup>
        {books.map((book, idx) => (
          <Card key={idx} className="mx-2">
            <Card.Img variant="top" src="https://via.placeholder.com/140x200" />
            <Card.Body>
              <Card.Title>{book.title}</Card.Title>
              <Card.Text className="text-muted">{book.price}</Card.Text>
            </Card.Body>
          </Card>
        ))}
      </CardGroup>
    </Container>
  );
}

export default NewArrivals;
