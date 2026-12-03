import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import InternshipDetailsPage from "./pages/InternshipDetailsPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/internships/:id" element={<InternshipDetailsPage />} />
        <Route path="*" element={<main className="detail-page"><h1>Page not found</h1><a href="/">Return home</a></main>} />
      </Routes>
    </>
  );
}
