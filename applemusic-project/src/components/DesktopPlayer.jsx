import { Container, Row, Col } from "react-bootstrap";
import appleLogo from "../assets/logos/apple.svg";

const DesktopPlayer = () => (
  <Container fluid className="d-flex justify-content-between align-items-center py-1" style={{ backgroundColor: "#2C2C2C" }}>
    <div className="d-flex align-items-center gap-3 fs-5 ms-5">
      <i className="bi bi-shuffle text-muted"></i>
      <i className="bi bi-skip-start-fill text-muted"></i>
      <i className="bi bi-play-fill fs-3 text-muted"></i>
      <i className="bi bi-skip-end-fill text-muted"></i>
      <i className="bi bi-repeat text-muted"></i>
    </div>
    <div
      className="rounded-2 d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: "#323232",
        width: "400px",
        height: "34px",
      }}
    >
      <img
        src={appleLogo}
        alt="Apple logo"
        style={{
          height: "33px",
          width: "auto",
          filter: "brightness(0) invert(0.7)",
        }}
      />
    </div>
    <button className="btn btn-danger btn-sm fw-bold px-3">
      <i className="bi bi-person-fill me-2"></i>Accedi
    </button>
  </Container>
);

export default DesktopPlayer;
