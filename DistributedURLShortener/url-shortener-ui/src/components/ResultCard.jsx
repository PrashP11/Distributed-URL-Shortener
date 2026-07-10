import "./ResultCard.css";

function ResultCard() {
  const shortUrl = "http://localhost:8080/aB12X";
  const clicks = 24;
  const created = "23 Jun 2026";
  const expires = "30 Jun 2026";

  const copyUrl = () => {
    navigator.clipboard.writeText(shortUrl);

    alert("Copied to clipboard!");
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
          <h3>{expires}</h3>

          <p>Expires</p>
        </div>
      </div>

      <div className="actionButtons">
        <button className="visitBtn">🌍 Visit URL</button>

        <button className="analyticsBtn">📊 Analytics</button>
      </div>
    </div>
  );
}

export default ResultCard;
