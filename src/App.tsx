import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

import { Entete } from "./composants/commun/Entete";
import { Accueil } from "./pages/Accueil";
import { PiedDePage } from "./composants/commun/PiedDePage";
import CV from "./pages/CV";

function ApplicationPortfolio() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Entete />

      <main>
        <Accueil />
      </main>

      <PiedDePage
        copyright="© 2026 Papa Mamadou Diouf. Tous droits réservés."
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ApplicationPortfolio />} />
        <Route path="/cv" element={<CV />} />
        <Route path="*" element={<ApplicationPortfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
