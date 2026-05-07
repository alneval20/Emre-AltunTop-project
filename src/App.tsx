import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import PageWrapper from "./components/PageWrapper.tsx";
import Home from "./pages/Home.tsx";
import Artist from "./pages/Artist.tsx";
import Works from "./pages/Works.tsx";
import Exhibitions from "./pages/Exhibitions.tsx";
import ExhibitionDetail from "./pages/ExhibitionDetail.tsx";
import Workshop from "./pages/Workshop.tsx";
import Contact from "./pages/Contact.tsx";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        <main className="flex-grow">
          <PageWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sanatci" element={<Artist />} />
              <Route path="/eserler" element={<Works />} />
              <Route path="/sergiler" element={<Exhibitions />} />
              <Route path="/sergiler/:slug" element={<ExhibitionDetail />} />
              <Route path="/atolye" element={<Workshop />} />
              <Route path="/iletisim" element={<Contact />} />
            </Routes>
          </PageWrapper>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

