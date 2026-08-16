import { useState } from "react";
import "./UrlForm.css";

const API_BASE_URL = "http://localhost:8080";

function UrlForm({ onUrlCreated }) {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [expiry, setExpiry] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateUrl = (value) => {
    let normalizedUrl = value.trim();

    if (!normalizedUrl) {
      return null;
    }


    if (
      !normalizedUrl.startsWith("http://") &&
      !normalizedUrl.startsWith("https://")
    ) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    try {
      new URL(normalizedUrl);
      return normalizedUrl;
    } catch {
      return null;
    }
  };

  const validateAlias = (value) => {
    if (!value.trim()) {
      return true;
    }

    return /^[a-zA-Z0-9_-]+$/.test(value.trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Generate Short URL clicked");
    setError("");
    const normalizedUrl = validateUrl(url);

    if (!normalizedUrl) {
      setError("Please enter a valid URL.");
      return;
    }

    if (!validateAlias(alias)) {
      setError(
        "Custom alias can contain only letters, numbers, hyphens and underscores."
      );
      return;
    }


    if (expiry && Number(expiry) <= 0) {
      setError("Expiry days must be greater than 0.");
      return;
    }

    try {
      setLoading(true);

      const requestBody = {
        url: normalizedUrl,
        customAlias: alias.trim() || null,
        expiryDays: expiry ? Number(expiry) : null,
      };

      console.log("Sending request:", requestBody);

      const response = await fetch(
        `${API_BASE_URL}/api/v1/urls`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(requestBody),
        }
      );

      console.log("Response status:", response.status);

      if (!response.ok) {
        let errorMessage = "Failed to create short URL.";

        try {
          const errorData = await response.json();

          errorMessage =
            errorData.message ||
            errorData.error ||
            errorMessage;
        } catch {
          const errorText = await response.text();

          if (errorText) {
            errorMessage = errorText;
          }
        }

        throw new Error(errorMessage);
      }

      const data = await response.json();
      console.log("Backend response:", data);

      if (!data.shortUrl) {
        throw new Error(
          "Backend response did not contain a short URL."
        );
      }

      if (typeof onUrlCreated === "function") {
        onUrlCreated(data.shortUrl);
      } else {
        console.warn(
          "onUrlCreated callback was not provided."
        );
      }

      setUrl("");
      setAlias("");
      setExpiry("");

      console.log(
        "URL created successfully:",
        data.shortUrl
      );

    } catch (err) {
      console.error(
        "Error creating short URL:",
        err
      );

      setError(
        err.message ||
          "Unable to create short URL. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="urlCard"
      onSubmit={handleSubmit}
      noValidate
    >

      <div className="cardHeader">
        <h2>Create Short URL</h2>

        <p>
          Enter your long URL below and generate a
          secure short link.
        </p>
      </div>

      <div className="inputGroup">
        <label htmlFor="longUrl">
          🔗 Long URL
        </label>

        <input
          id="longUrl"
          type="url"
          placeholder="https://www.example.com/very/long/url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);

            if (error) {
              setError("");
            }
          }}
          autoComplete="url"
          disabled={loading}
        />
      </div>

      <div className="row">

        <div className="inputGroup">
          <label htmlFor="customAlias">
            🎯 Custom Alias
          </label>

          <input
            id="customAlias"
            type="text"
            placeholder="my-link"
            value={alias}
            onChange={(e) => {
              setAlias(e.target.value);

              if (error) {
                setError("");
              }
            }}
            maxLength={50}
            autoComplete="off"
            disabled={loading}
          />

          <small>
            Optional · e.g. my-link
          </small>
        </div>

        <div className="inputGroup">
          <label htmlFor="expiry">
            📅 Expiry (Days)
          </label>

          <input
            id="expiry"
            type="number"
            min="1"
            max="3650"
            placeholder="7"
            value={expiry}
            onChange={(e) => {
              setExpiry(e.target.value);

              if (error) {
                setError("");
              }
            }}
            disabled={loading}
          />

          <small>
            Optional
          </small>
        </div>

      </div>

      {error && (
        <div className="errorMessage">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        className={`generateBtn ${
          loading ? "loading" : ""
        }`}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Generating...
          </>
        ) : (
          <>
            ⚡ Generate Short URL
          </>
        )}
      </button>

      <div className="divider"></div>
      
      <div className="features">
        <div className="feature">
          <span>⚡</span>
          <span>Fast</span>
        </div>

        <div className="feature">
          <span>🔒</span>
          <span>Secure</span>
        </div>

        <div className="feature">
          <span>📊</span>
          <span>Analytics</span>
        </div>

      </div>
    </form>
  );
}

export default UrlForm;