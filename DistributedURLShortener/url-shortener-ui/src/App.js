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

  const handleClearResult = () => {
    setShortUrl("");
  };

  return (
    <div className="app">
      <div className="background"></div>

      <Navbar />

      <main className="container">
        <section className="hero">
          <h1>🔗 LinkForge</h1>

          <p className="subtitle">
            Enterprise URL Shortening Platform
          </p>

          <p className="heroDescription">
            Transform long URLs into short, secure and
            shareable links in seconds.
          </p>
        </section>

        <UrlForm
          onUrlCreated={handleUrlCreated}
        />

        {shortUrl && (
          <ResultCard
            shortUrl={shortUrl}
            onClear={handleClearResult}
          />
        )}

        <StatsCards />
      </main>
    </div>
  );
}

export default App;