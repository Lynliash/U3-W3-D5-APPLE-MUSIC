import { Container, Row, Col } from "react-bootstrap";

const Altro = () => {
  const categorie = [
    "Esplora per genere",
    "Worldwide",
    "Video musicali",
    "Decenni",
    "Classifiche",
    "Nuovi artisti",
    "Attività e stati d'animo",
    "Audio spaziale",
    "Hit del passato",
  ];

  return (
    <Container fluid className="mt-5 px-3">
      <h3 className="fw-bold fs-4 text-white mb-3">Altro da esplorare</h3>

      <Row className="row-cols-1 row-cols-md-3 g-3">
        {categorie.map((item, index) => (
          <Col key={index}>
            <div
              className="rounded p-3 d-flex align-items-center justify-content-between"
              style={{
                backgroundColor: "#2c2c2e",
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <span className="text-danger fw-bold" style={{ fontSize: "1rem" }}>
                {item}
              </span>
              <i className="bi bi-chevron-right text-danger"></i>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Altro;
