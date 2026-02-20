import { useEffect, useState } from "react";
import { Container, Spinner } from "react-bootstrap";

const NuoveUscite = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=Maneskin")
      .then((res) => res.json())
      .then((data) => {
        setSongs(data.data.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Errore API:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner animation="border" variant="danger" className="d-block mx-auto mt-5" />;

  const primaRiga = songs.slice(0, 5);
  const secondaRiga = songs.slice(5, 10);

  return (
    <Container fluid className="mt-4 px-3">
      <div className="d-flex align-items-center mb-3">
        <h3 className="fw-bold fs-4 m-0 text-white">Nuove uscite</h3>
        <i className="bi bi-chevron-right ms-2 text-muted"></i>
      </div>

      {/* PRIMA RIGA*/}
      <div className="d-flex overflow-x-auto pb-3 no-scrollbar uscita-container-responsive">
        {primaRiga.map((song) => (
          <div key={song.id} className="uscita-card-wrapper">
            <img src={song.album.cover_medium} alt={song.title} className="img-fluid rounded-3 mb-2 shadow" />
            <p className="m-0 text-white text-truncate fw-medium" style={{ fontSize: "0.8rem" }}>
              {song.title} <i className="ms-2 bi bi-explicit-fill"></i>
            </p>
            <p className="text-muted text-truncate" style={{ fontSize: "0.75rem" }}>
              {song.artist.name}
            </p>
          </div>
        ))}
      </div>

      {/* NON TOCCARE PIU CHE STA FUNZIONANDO */}

      {/* SECONDA RIGA */}
      <div className="d-flex overflow-x-auto pb-3 no-scrollbar uscita-container-responsive">
        {secondaRiga.map((song) => (
          <div key={song.id} className="uscita-card-wrapper">
            <img src={song.album.cover_medium} alt={song.title} className="img-fluid rounded-3 mb-2 shadow" />
            <p className="m-0 text-white text-truncate fw-medium" style={{ fontSize: "0.8rem" }}>
              {song.title} <i className="ms-2 bi bi-explicit-fill"></i>
            </p>
            <p className="text-muted text-truncate" style={{ fontSize: "0.75rem" }}>
              {song.artist.name}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default NuoveUscite;
