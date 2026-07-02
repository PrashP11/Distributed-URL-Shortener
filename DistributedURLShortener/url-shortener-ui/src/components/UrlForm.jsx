import { useState } from "react";
import "./UrlForm.css";

function UrlForm() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [expiry, setExpiry] = useState("");

  return (
    <div className="form">
      <div className="inputGroup">
        <label>Long URL</label>

        <input
          type="text"
          placeholder="https://example.com/my-very-long-url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="inputGroup">
        <label>Custom Alias</label>

        <input
          type="text"
          placeholder="my-link"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
        />
      </div>

      <div className="inputGroup">
        <label>Expiry Days</label>

        <input
          type="number"
          placeholder="7"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />
      </div>

      <button className="generateBtn">🚀 Generate Short URL</button>
    </div>
  );
}

export default UrlForm;
