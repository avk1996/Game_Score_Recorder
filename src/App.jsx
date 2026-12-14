import "./App.css";
import HomePage from "./pages/HomePage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScorePage from "./pages/ScorePage";
import SelectPlayers from "./pages/SelectPlayers";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/score_page" element={<ScorePage />} />
          <Route path="/select_player" element={<SelectPlayers />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
