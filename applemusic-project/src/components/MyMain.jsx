import React from "react";
import image1A from "../assets/images/1a.png";
import image1B from "../assets/images/1b.png";
import { Col, Container, Row } from "react-bootstrap";
const news = [
  {
    titolo: "Rilassati, al resto pensiamo noi.",
    sottotitolo: "NUOVA STAZIONE RADIO",
    img: image1A,
    alt: "Radio Chill",
  },
  {
    titolo: "Ecco la nuova casa latina",
    sottotitolo: "NUOVA STAZIONE RADIO",
    img: image1B,
    alt: "Radio Latina",
  },
];

const MyMain = () => {
  return (
    <Container fluid className="px-3">
      <h2 className="fw-bold mb-3 fs-1 mt-3 border-bottom border-secondary pb-2">Novità</h2>

      <div className="d-flex flex-nowrap overflow-x-auto d-md-row flex-md-wrap pb-2 no-scrollbar">
        {news.map((item, index) => (
          <div key={index} className="col-11 col-md-6 flex-shrink-0 flex-md-shrink-1 p-2">
            <div className="h-100">
              <small className="text-secondary fw-bold" style={{ fontSize: "0.7rem" }}>
                {item.sottotitolo}
              </small>
              <p className="fw-medium text-white mb-2" style={{ fontSize: "1.1rem", lineHeight: "1.2" }}>
                {item.titolo}
              </p>
              <img src={item.img} alt={item.alt} className="img-fluid rounded-3 shadow-sm w-100" style={{ objectFit: "cover" }} />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default MyMain;
