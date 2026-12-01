
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Registration from "./Registration";
import Login from "./login";
import Details from "./Details";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/details" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
