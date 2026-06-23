import { useState } from "react";
import API from "../api/urlApi";

function UrlForm() {

    const [url, setUrl] = useState("");
    const [customAlias, setCustomAlias] = useState("");
    const [expiryDays, setExpiryDays] = useState("");

    const [shortUrl, setShortUrl] = useState("");

    const createUrl = async () => {

        try {

            const response = await API.post(
                "/api/v1/urls",
                {
                    url,
                    customAlias,
                    expiryDays: expiryDays || null
                }
            );

            setShortUrl(response.data.shortUrl);

        } catch(error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    return (
        <div>

            <input
                placeholder="Enter URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />

            <br />

            <input
                placeholder="Custom Alias"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
            />

            <br />

            <input
                placeholder="Expiry Days"
                value={expiryDays}
                onChange={(e) => setExpiryDays(e.target.value)}
            />

            <br />

            <button onClick={createUrl}>
                Generate
            </button>

            {shortUrl && (
                <div>
                    <h3>Generated URL</h3>
                    <p>{shortUrl}</p>
                </div>
            )}

        </div>
    );
}

export default UrlForm;