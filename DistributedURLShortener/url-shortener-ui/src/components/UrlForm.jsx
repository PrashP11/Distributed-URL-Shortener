import { useState } from "react";
import "./UrlForm.css";

function UrlForm({ onUrlCreated }) {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [expiry, setExpiry] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Generate Short URL clicked");
    setError("");

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);

      const requestBody = {
        url: url,
        customAlias: alias || null,
      };

      console.log("Sending request:", requestBody);

      const response = await fetch("http://localhost:8080/api/v1/urls", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(requestBody),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Backend error:", errorText);

        throw new Error(errorText || "Failed to create short URL");
      }

      const data = await response.json();
      console.log("Backend response:", data);
      if (data.shortUrl) {
        onUrlCreated(data.shortUrl);
      }
    } catch (err) {
      console.error("Error creating short URL:", err);

      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="urlCard" onSubmit={handleSubmit}>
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
            min="1"
            placeholder="7"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="errorMessage">⚠️ {error}</div>}

      <button type="submit" className="generateBtn" disabled={loading}>
        {loading ? "⏳ Generating..." : "⚡ Generate Short URL"}
      </button>

      <div className="divider"></div>

      <div className="features">
        <div className="feature">⚡ Fast</div>

        <div className="feature">🔒 Secure</div>

        <div className="feature">📊 Analytics</div>
      </div>
    </form>
  );
}

export default UrlForm;
