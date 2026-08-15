import { useState } from "react";

import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import StatsCards from "./components/StatsCards";

import "./App.css";

function App() {

  const [shortUrl, setShortUrl] = useState("");

  const handleUrlCreated = (url) => {
    console.log("URL created successfully:", url);

    setShortUrl(url);
  };

  return (
    <div className="app">

      <div className="background"></div>

      <Navbar />

      <div className="container">

        <h1>🔗 LinkForge</h1>

        <p className="subtitle">
          Enterprise URL Shortening Platform
        </p>

        <UrlForm
          onUrlCreated={handleUrlCreated}
        />

        <ResultCard
          shortUrl={shortUrl}
        />

        <StatsCards />

      </div>

    </div>
  );
}

export default App;