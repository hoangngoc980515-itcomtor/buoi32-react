import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeTemplate from "./pages/HomeTemplate";
import AdminTemplate from "./pages/AdminTemplate";
import Home from "./pages/HomeTemplate/Home/Home";
import About from "./pages/HomeTemplate/About/About";
import ListMovie from "./pages/HomeTemplate/ListMovie/ListMovie";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<HomeTemplate />}>

          <Route path="" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="list-movie" element={<ListMovie />} />
          
        </Route>
        <Route path="admin" element={<AdminTemplate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
