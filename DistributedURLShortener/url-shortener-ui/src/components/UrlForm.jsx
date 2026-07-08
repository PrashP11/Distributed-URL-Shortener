import { useState } from "react";
import "./UrlForm.css";

function UrlForm() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [expiry, setExpiry] = useState("");

  return (
    <div className="urlCard">
      <div className="cardHeader">
        <h2>Create Short URL</h2>

        <p>Enter your long URL below and generate a secure short link.</p>
      </div>

      <div className="inputGroup">
        <label>🔗 Long URL</label>

        <input
          type="text"
          placeholder="https://www.example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="row">
        <div className="inputGroup">
          <label>🎯 Custom Alias</label>

          <input
            type="text"
            placeholder="my-link"
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
          />
        </div>

        <div className="inputGroup">
          <label>📅 Expiry (Days)</label>

          <input
            type="number"
            placeholder="7"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
          />
        </div>
      </div>

      <button className="generateBtn">⚡ Generate Short URL</button>

      <div className="divider"></div>

      <div className="features">
        <div className="feature">⚡ Fast</div>

        <div className="feature">🔒 Secure</div>

        <div className="feature">📊 Analytics</div>
      </div>
    </div>
  );
}

export default UrlForm;
