import { Routes, Route } from "react-router-dom";
import Accueil from "./pages/Accuiel"; // именно Accuiel, как ты писала

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
    </Routes>
  );
}

