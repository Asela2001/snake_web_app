import { Route, Router, Routes } from "react-router";
import HomePage from "./components/HomePage.jsx";
import DetectPage from "./components/DetectPage.jsx";
import SnakeDetailsPage from "./components/SnakeDetailsPage.jsx";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detect" element={<DetectPage />} />
        <Route path="/snake-details" element={<SnakeDetailsPage />} />
      </Routes>
    </div>
  );
};

export default App;
