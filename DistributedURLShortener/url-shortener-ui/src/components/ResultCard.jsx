import "./ResultCard.css";

function ResultCard({ shortUrl }) {
  if (!shortUrl) {
    return null;
  }

  const clicks = 0;

  const created = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      alert("Copied to clipboard!");
    } catch (error) {
      console.error("Failed to copy URL:", error);
    }
  };

  const visitUrl = () => {
    window.open(shortUrl, "_blank");
  };

  return (
    <div className="resultCard">
      <div className="successIcon">✓</div>

      <h2>URL Generated Successfully</h2>

      <p className="successText">Your short link is ready to use.</p>

      <div className="urlBox">
        <span>{shortUrl}</span>

        <button onClick={copyUrl}>📋 Copy</button>
      </div>

      <div className="stats">
        <div>
          <h3>{clicks}</h3>
          <p>Clicks</p>
        </div>

        <div>
          <h3>{created}</h3>
          <p>Created</p>
        </div>

        <div>
          <h3>—</h3>
          <p>Expires</p>
        </div>
      </div>

      <div className="actionButtons">
        <button className="visitBtn" onClick={visitUrl}>
          🌍 Visit URL
        </button>

        <button
          className="analyticsBtn"
          onClick={() => {
            console.log("Analytics requested for:", shortUrl);
          }}
        >
          📊 Analytics
        </button>
      </div>
    </div>
  );
}

export default ResultCard;
