import "./App.css";
import UrlForm from "./components/UrlForm";

function App() {
  return (
    <div className="app">
      <div className="background"></div>

      <div className="container">
        <h1>🔗 Distributed URL Shortener</h1>

        <p className="subtitle">
          Fast. Secure. Reliable.
          <br />
          Shorten, manage and share your URLs effortlessly.
        </p>

        <UrlForm />
      </div>
    </div>
  );
}

export default App;
