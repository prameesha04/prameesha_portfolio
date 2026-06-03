import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function App() {
  useEffect(() => {
    const testConnection = async () => {
      if (!BACKEND_URL) {
        console.warn(
          "VITE_BACKEND_URL is not defined. Skipping backend API request.",
        );
        return;
      }

      const API = `${BACKEND_URL}/api`;
      try {
        const response = await axios.get(`${API}/`);
        console.log(response.data.message);
      } catch (e) {
        console.error(e, `errored out requesting / api`);
      }
    };
    testConnection();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
