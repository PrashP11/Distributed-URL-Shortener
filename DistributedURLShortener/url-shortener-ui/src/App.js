import "./App.css";

import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";

function App() {
  return (
    <div className="app">
      <div className="background"></div>

      <Navbar />

      <div className="container">
        <h1>🔗 Distributed URL Shortener</h1>

        <p className="subtitle">
          Enterprise-grade URL shortening platform built with Spring Boot, React
          and MySQL.
        </p>

        <UrlForm />
      </div>
    </div>
  );
}

export default App;
