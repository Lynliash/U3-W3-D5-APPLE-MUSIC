import imageEpisodeA from "../assets/images/2a.png";
import imageEpisodeB from "../assets/images/2b.png";
import imageEpisodeC from "../assets/images/2c.png";
import imageEpisodeD from "../assets/images/2d.png";
import imageEpisodeE from "../assets/images/2e.png";
import { Container } from "react-bootstrap";

const Episodi = () => {
  const episodi = [
    { id: 1, img: imageEpisodeA, titolo: "Prólogo con Abuelo" },
    { id: 2, img: imageEpisodeB, titolo: "The Wanderer" },
    { id: 3, img: imageEpisodeC, titolo: "Michael Bublé & Carly Pearce" },
    { id: 4, img: imageEpisodeD, titolo: "Stephan Moccio: The Zane Lowe Interview" },
    { id: 5, img: imageEpisodeE, titolo: "Chart Spotlight: Julia Michaels" },
  ];

  return (
    <Container fluid className="mt-4 px-3">
      {/* 1. Titolo Sezione */}
      <div className="d-flex align-items-center mb-3">
        <h3 className="fw-bold fs-4 m-0 text-white">Nuovi episodi radio</h3>
        <i className="bi bi-chevron-right ms-2 text-muted"></i>
      </div>

      <div className="d-flex overflow-x-auto pb-3 gap-3 no-scrollbar episodio-container-responsive">
        {episodi.map((ep) => (
          <div key={ep.id} className="flex-shrink-0 episodio-card-wrapper">
            <div className="episode-card">
              <img src={ep.img} className="img-fluid rounded-3 mb-2 shadow" alt={ep.titolo} />
              <p className="small text-truncate m-0 fw-medium text-white">{ep.titolo}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .episodio-card-wrapper {
          width: calc(100% / 2.5);
          min-width: 150px;
        }


        @media (min-width: 768px) {
          .episodio-container-responsive {
            overflow-x: hidden !important;
            justify-content: space-between;
          }
          .episodio-card-wrapper {
            width: calc(20% - 12px) !important; 
            min-width: auto !important;
          }
        }
      `}</style>
    </Container>
  );
};

export default Episodi;
