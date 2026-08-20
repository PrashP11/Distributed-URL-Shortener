import { useState } from "react";
import "./UrlForm.css";

const API_BASE_URL = "http://localhost:8080";
const CREATE_URL_ENDPOINT = `${API_BASE_URL}/api/v1/urls`;
const REQUEST_TIMEOUT = 10000;

const normalizeUrl = (value) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return null;
  }

  let normalizedUrl = trimmedValue;

  if (
    !normalizedUrl.startsWith("http://") &&
    !normalizedUrl.startsWith("https://")
  ) {
    normalizedUrl = `https://${normalizedUrl}`;
  }

  try {
    const parsedUrl = new URL(normalizedUrl);

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return null;
    }

    return parsedUrl.toString();
  } catch {
    return null;
  }
};

const validateAlias = (alias) => {
  const value = alias.trim();

  if (!value) {
    return null;
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
    return "Custom alias can contain only letters, numbers, hyphens and underscores.";
  }

  if (value.length < 2) {
    return "Custom alias must contain at least 2 characters.";
  }

  if (value.length > 50) {
    return "Custom alias cannot exceed 50 characters.";
  }

  return null;
};

const validateExpiry = (expiry) => {
  if (!expiry) {
    return null;
  }

  const days = Number(expiry);

  if (!Number.isInteger(days)) {
    return "Expiry must be a whole number.";
  }

  if (days < 1) {
    return "Expiry must be at least 1 day.";
  }

  if (days > 3650) {
    return "Expiry cannot exceed 3650 days.";
  }

  return null;
};

const createShortUrl = async (requestBody) => {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(CREATE_URL_ENDPOINT, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(requestBody),

      signal: controller.signal,
    });

    let responseData = null;

    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      responseData = await response.json();
    } else {
      const text = await response.text();

      responseData = text ? { message: text } : null;
    }

    if (!response.ok) {
      const message =
        responseData?.message ||
        responseData?.error ||
        responseData?.detail ||
        `Request failed with status ${response.status}`;

      throw new Error(message);
    }

    if (!responseData?.shortUrl) {
      throw new Error("Backend response did not contain a short URL.");
    }

    return responseData;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(
        "Request timed out. Please make sure the backend is running.",
      );
    }

    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error(
        "Unable to connect to the backend. Please check that Spring Boot is running on port 8080.",
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

function UrlForm({ onUrlCreated }) {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [expiry, setExpiry] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const clearError = () => {
    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setError("");

    const trimmedUrl = url.trim();
    const trimmedAlias = alias.trim();
    const trimmedExpiry = expiry.trim();

    const normalizedUrl = normalizeUrl(trimmedUrl);

    if (!normalizedUrl) {
      setError("Please enter a valid HTTP or HTTPS URL.");

      return;
    }

    const aliasError = validateAlias(trimmedAlias);

    if (aliasError) {
      setError(aliasError);
      return;
    }

    const expiryError = validateExpiry(trimmedExpiry);

    if (expiryError) {
      setError(expiryError);
      return;
    }

    const requestBody = {
      url: normalizedUrl,
      customAlias: trimmedAlias || null,
      expiryDays: trimmedExpiry ? Number(trimmedExpiry) : null,
    };

    console.log("Creating short URL:", requestBody);

    try {
      setLoading(true);
      const data = await createShortUrl(requestBody);
      console.log("Short URL created:", data);

      if (typeof onUrlCreated === "function") {
        onUrlCreated(data.shortUrl);
      } else {
        console.warn("onUrlCreated callback was not provided.");
      }

      setUrl("");
      setAlias("");
      setExpiry("");
    } catch (error) {
      console.error("Error creating short URL:", error);

      setError(
        error.message || "Something went wrong while creating the short URL.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="urlCard" onSubmit={handleSubmit} noValidate>

      <div className="cardHeader">
        <h2>Create Short URL</h2>

        <p>Enter your long URL below and generate a secure short link.</p>
      </div>

      <div className="inputGroup">
        <label htmlFor="longUrl">🔗 Long URL</label>

        <input
          id="longUrl"
          name="url"
          type="url"
          inputMode="url"
          placeholder="https://www.example.com/very/long/url"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            clearError();
          }}
          autoComplete="url"
          disabled={loading}
          aria-invalid={Boolean(error)}
          required
        />
      </div>

      <div className="row">

        <div className="inputGroup">
          <label htmlFor="customAlias">🎯 Custom Alias</label>

          <input
            id="customAlias"
            name="customAlias"
            type="text"
            placeholder="my-link"
            value={alias}
            onChange={(event) => {
              setAlias(event.target.value);
              clearError();
            }}
            maxLength={50}
            autoComplete="off"
            disabled={loading}
          />

          <small>Optional · 2–50 characters</small>
        </div>

        <div className="inputGroup">
          <label htmlFor="expiry">📅 Expiry (Days)</label>

          <input
            id="expiry"
            name="expiry"
            type="number"
            min="1"
            max="3650"
            step="1"
            placeholder="7"
            value={expiry}
            onChange={(event) => {
              setExpiry(event.target.value);
              clearError();
            }}
            disabled={loading}
          />

          <small>Optional · Max 3650 days</small>
        </div>
      </div>

      {error && (
        <div className="errorMessage" role="alert">
          <span>⚠️</span>

          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        className={`generateBtn ${loading ? "loading" : ""}`}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Generating...
          </>
        ) : (
          <>⚡ Generate Short URL</>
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
