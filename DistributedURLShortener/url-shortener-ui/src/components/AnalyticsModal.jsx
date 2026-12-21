import { useEffect, useState } from "react";
import { urlApi } from "../api/urlApi";

export default function AnalyticsModal({ shortCode, onClose }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    urlApi.analytics(shortCode).then(({ data: result }) => { if (active) setData(result); })
      .catch((e) => { if (active) setError(e.userMessage || "Unable to load analytics."); });
    return () => { active = false; };
  }, [shortCode]);
  return <div className="lf-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="lf-modal lf-analytics" role="dialog" aria-modal="true" aria-labelledby="analytics-title">
      <button className="lf-modal-close" onClick={onClose} aria-label="Close">×</button><h2 id="analytics-title">Link analytics</h2>
      {!data && !error && <p className="lf-muted">Loading analytics…</p>}
      {error && <p className="lf-error" role="alert">{error}</p>}
      {data && <><p className="lf-code">/{data.shortCode}</p><div className="lf-total-clicks"><strong>{Number(data.totalClicks || 0).toLocaleString("en-IN")}</strong><span>Total clicks</span></div><p className="lf-original">{data.originalUrl}</p><h3>Recent clicks (up to 100)</h3>
        {!data.clickHistory?.length ? <p className="lf-muted">No click history recorded yet.</p> : <div className="lf-history">{data.clickHistory.map((click, index) => <div className="lf-click" key={`${click.clickedAt}-${index}`}><span>{new Date(click.clickedAt).toLocaleString()}</span><small>{click.referer || "Direct"} · {click.userAgent || "Unknown browser"}</small></div>)}</div>}
      </>}
    </section>
  </div>;
}
