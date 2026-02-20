import "./App.css";
import { Row, Col } from "react-bootstrap"; // Mancava questo!
import DeskSidebar from "./components/DesktopSidebar";
import MyMain from "./components/MyMain";
import MobileNavbar from "./components/MyNavbar"; // Importa 'MyNavbar' come 'MobileNavbar'
import Episodi from "./components/Episodi";
import NuoveUscite from "./components/NuoveUscite";
import Altro from "./components/AltroDaEsplorare";
import Footer from "./components/MyFooter";
import MobilePlayer from "./components/MobilePlayer";
import DesktopPlayer from "./components/DesktopPlayer"; // Assicurati che esista il file

function App() {
  return (
    <div style={{ backgroundColor: "#1f1f1f", minHeight: "100vh", color: "white" }}>
      <MobileNavbar />

      <Row className="g-0">
        <Col md={3} lg={2} className="d-none d-md-block position-fixed start-0 top-0 vh-100 border-end border-secondary" style={{ backgroundColor: "#212529" }}>
          <DeskSidebar />
        </Col>

        <Col xs={12} lg={{ span: 10, offset: 2 }}>
          <div className="sticky-top d-none d-md-block border-bottom border-secondary" style={{ zIndex: 1020, backgroundColor: "#252525" }}>
            <DesktopPlayer />
          </div>

          <main>
            <MyMain />
            <Episodi />
            <NuoveUscite />
            <Altro />
          </main>

          <Footer />
        </Col>
      </Row>

      <MobilePlayer />
    </div>
  );
}

export default App;
