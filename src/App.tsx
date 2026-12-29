import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import DetailSurah from "./pages/DetailSurah";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/surah/:nomor" element={<DetailSurah />} />
    </Routes>
  );
};

export default App;
