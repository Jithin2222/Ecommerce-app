import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const testimonials = [
  { text: "Best selection of books!", author: "Emily Johnson" },
  { text: "Highly recommend Book Haven!", author: "Michael Smith" },
  { text: "Amazing deals & collection.", author: "Sophia Brown" },
];

function CustomerTestimonials() {
  return (
    <Container fluid className="my-5">
      <h2 className="mb-4 fw-bold">Customer Testimonials</h2>
      <Row>
        {testimonials.map((item, idx) => (
          <Col key={idx} sm={12} md={4} className="mb-3">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Text>"{item.text}"</Card.Text>
              </Card.Body>
              <Card.Footer className="text-muted">- {item.author}</Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CustomerTestimonials;
