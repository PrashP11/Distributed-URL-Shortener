import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="background"></div>

      <Navbar />

      <div className="container">
        <h1>🔗 Distributed URL Shortener</h1>

        <p className="subtitle">
          Fast, Secure and Enterprise Ready URL Management
        </p>

        <UrlForm />

        <ResultCard />
      </div>
    </div>
  );
}

export default App;
