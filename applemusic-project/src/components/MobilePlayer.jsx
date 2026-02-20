import { Container, Row, Col } from "react-bootstrap";

const MobilePlayer = () => {
  return (
    <div className="fixed-bottom d-md-none px-2 pb-2" style={{ zIndex: 1050 }}>
      <Container fluid className="rounded-3 py-2 player-shadow border-0">
        <Row className="align-items-center">
          <Col xs={8} className="d-flex align-items-center">
            <div
              className="rounded-2 me-3 d-flex align-items-center justify-content-center"
              style={{
                width: "45px",
                height: "45px",
                backgroundColor: "#3a3a3c",
              }}
            >
              <i className="bi bi-music-note-beamed text-secondary fs-4"></i>
            </div>
            <div className="text-truncate">
              <p className="m-0 text-white fw-medium text-truncate" style={{ fontSize: "0.9rem" }}>
                Brano in riproduzione
              </p>
            </div>
          </Col>

          <Col xs={4} className="d-flex justify-content-end align-items-center gap-4 pe-2">
            <i className="bi bi-play-fill text-muted fs-1"></i>
            <i className="bi bi-fast-forward-fill text-muted fs-2" style={{ opacity: 0.6 }}></i>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MobilePlayer;
