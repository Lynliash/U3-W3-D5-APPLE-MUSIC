import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="py-4 pb-5 pb-md-3 px-3 mt-4 bg-grey" style={{ fontSize: "0.85rem", width: "100%" }}>
      <Container fluid>
        <Row className="mb-3">
          <Col className="d-flex align-items-center mb-3">
            <span className="text-white me-2">Italia</span>
            <span className="me-2 text-secondary">|</span>
            <span>English (UK)</span>
          </Col>
        </Row>

        <Row className="mb-2">
          <Col>
            <p className="m-0">
              Copyright © 2024 <span className="text-white fw-medium">Apple Inc.</span> Tutti i diritti riservati.
            </p>
          </Col>
        </Row>

        <Row>
          <Col className="d-flex flex-wrap gap-2 align-items-center">
            <span className="text-light">Condizioni dei servizi internet</span>
            <span className="text-secondary">|</span>
            <span className="text-light">Apple Music e privacy</span>
            <span className="text-secondary">|</span>
            <span className="text-light">Avviso sui cookie</span>
            <span className="text-secondary">|</span>
            <span className="text-light">Supporto</span>
            <span className="text-secondary">|</span>
            <span className="text-light">Feedback</span>
          </Col>
          {/* NON LO CANCELLARE, SERVE COME SPAZIATURA */}
          <div className="my-4 d-md-none"></div>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
