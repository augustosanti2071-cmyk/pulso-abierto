import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CryptoDetail from "./pages/CryptoDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crypto/:id" element={<CryptoDetail />} />
      </Routes>
    </BrowserRouter>
  );
}