import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import StatsCards from "./components/StatsCards";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="background"></div>

      <Navbar />

      <div className="container">
        <h1>🔗 LinkForge</h1>

        <p className="subtitle">Enterprise URL Shortening Platform</p>

        <UrlForm />

        <ResultCard />

        <StatsCards />
      </div>
    </div>
  );
}

export default App;
