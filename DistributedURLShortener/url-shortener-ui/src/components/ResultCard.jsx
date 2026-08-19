import { useState } from "react";
import "./ResultCard.css";

function ResultCard({ shortUrl, onAnalytics }) {
  const [copied, setCopied] = useState(false);

  if (!shortUrl) {
    return null;
  }

  const created = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error("Failed to copy URL:", error);
    }
  };

  const visitUrl = () => {
    window.open(
      shortUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleAnalytics = () => {
    console.log(
      "Analytics requested for:",
      shortUrl
    );

    if (typeof onAnalytics === "function") {
      onAnalytics(shortUrl);
    }
  };

  return (
    <div className="resultCard">

      {/* Success Icon */}

      <div className="successIcon">
        ✓
      </div>

      {/* Heading */}

      <h2>
        URL Generated Successfully
      </h2>

      <p className="successText">
        Your short link is ready to use.
      </p>

      <div className="urlBox">

        <a
          href={shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shortUrl"
        >
          {shortUrl}
        </a>

        <button
          type="button"
          onClick={copyUrl}
          className="copyBtn"
        >
          {copied ? "✓ Copied" : "📋 Copy"}
        </button>

      </div>

      <div className="stats">

        <div className="statItem">
          <h3>0</h3>
          <p>Clicks</p>
        </div>

        <div className="statItem">
          <h3>{created}</h3>
          <p>Created</p>
        </div>

        <div className="statItem">
          <h3>—</h3>
          <p>Expires</p>
        </div>

      </div>

      <div className="actionButtons">

        <button
          type="button"
          className="visitBtn"
          onClick={visitUrl}
        >
          🌍 Visit URL
        </button>

        <button
          type="button"
          className="analyticsBtn"
          onClick={handleAnalytics}
        >
          📊 Analytics
        </button>

      </div>

    </div>
  );
}

export default ResultCard;