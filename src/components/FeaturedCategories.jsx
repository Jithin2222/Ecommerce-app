import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function FeaturedCategories() {
  return (
    <Container fluid className="my-5">
      <h2 className="mb-4 fw-bold">Featured Categories</h2>
      <Row>
        <Col>
            <Card style={{width: '18rem', height:'20rem'}}>
                <Card.Img variant="top" src="https://images.unsplash.com/photo-1593061231114-1798846fd643?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D"/>
                <Card.Body>
                    <Card.Title>Action</Card.Title>
                    <Button variant="primary">View</Button>
                </Card.Body>
            </Card>
        </Col>
        <Col>
            <Card style={{width: '18rem', height:'20rem'}}>
                <Card.Img variant="top" src="https://plus.unsplash.com/premium_photo-1749135102582-19927170462a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"/>
                <Card.Body>
                    <Card.Title>Action</Card.Title>
                    <Button variant="primary">View</Button>
                </Card.Body>
            </Card>
        </Col>
        <Col>
            <Card style={{width: '18rem', height:'20rem'}}>
                <Card.Img variant="top" src="https://images.unsplash.com/photo-1601330676094-f67a35e167db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D"/>
                <Card.Body>
                    <Card.Title>Action</Card.Title>
                    <Button variant="primary">View</Button>
                </Card.Body>
            </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default FeaturedCategories;
