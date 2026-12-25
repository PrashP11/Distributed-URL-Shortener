import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import StatsCards from "./components/StatsCards";
import AuthModal from "./components/AuthModal";
import UrlList from "./components/UrlList";
import AnalyticsModal from "./components/AnalyticsModal";
import { urlApi } from "./api/urlApi";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("linkforge_user") || "null"); } catch { return null; }
  });
  const [showAuth, setShowAuth] = useState(false);
  const [urls, setUrls] = useState([]);
  const [loadingUrls, setLoadingUrls] = useState(false);
  const [analyticsCode, setAnalyticsCode] = useState("");
  const [listError, setListError] = useState("");

  const refreshUrls = useCallback(async () => {
    if (!localStorage.getItem("linkforge_token")) { setUrls([]); return; }
    setLoadingUrls(true); setListError("");
    try {
      const { data } = await urlApi.list(0, 100);
      setUrls(Array.isArray(data.content) ? data.content : []);
    } catch (error) { setListError(error.userMessage || "Could not load your links."); }
    finally { setLoadingUrls(false); }
  }, []);

  useEffect(() => { if (user) refreshUrls(); else setUrls([]); }, [user, refreshUrls]);
  useEffect(() => {
    const expire = () => setUser(null);
    window.addEventListener("linkforge:session-expired", expire);
    return () => window.removeEventListener("linkforge:session-expired", expire);
  }, []);

  const stats = useMemo(() => ({
    totalUrls: urls.length,
    totalClicks: urls.reduce((sum, item) => sum + Number(item.clickCount || 0), 0),
    activeUrls: urls.filter((item) => !item.expiresAt || new Date(item.expiresAt) > new Date()).length,
    expiredUrls: urls.filter((item) => item.expiresAt && new Date(item.expiresAt) <= new Date()).length,
  }), [urls]);

  const handleCreated = (data) => {
    setResult(data);
    if (user) refreshUrls();
  };
  const handleLogout = () => {
    localStorage.removeItem("linkforge_token"); localStorage.removeItem("linkforge_user");
    setUser(null); setUrls([]); setResult(null);
  };
  const handleDelete = async (code) => {
    try { await urlApi.remove(code); await refreshUrls(); }
    catch (error) { window.alert(error.userMessage || "Could not delete this link."); }
  };

  return <div className="app">
    <div className="background" />
    <Navbar onLogin={() => setShowAuth(true)} user={user} onLogout={handleLogout} />
    <main className="container" id="home">
      <section className="hero"><h1>🔗 LinkForge</h1><p className="subtitle">Enterprise URL Shortening Platform</p><p className="heroDescription">Transform long URLs into short, secure and shareable links in seconds.</p></section>
      <UrlForm onUrlCreated={handleCreated} />
      {result && <ResultCard shortUrl={result.shortUrl} onAnalytics={() => {
        const code = new URL(result.shortUrl).pathname.replace(/^\//, "");
        if (user) setAnalyticsCode(code); else setShowAuth(true);
      }} />}
      {user ? <>
        <StatsCards stats={stats} />
        {listError && <p className="lf-error" role="alert">{listError}</p>}
        <UrlList urls={urls} loading={loadingUrls} onAnalytics={setAnalyticsCode} onDelete={handleDelete} onRefresh={refreshUrls} />
      </> : <section className="lf-signin-prompt"><h2>Manage your links in one place</h2><p>Create an account or sign in to view your links, track clicks, and manage analytics. You can also shorten URLs without signing in.</p><button className="lf-primary" onClick={() => setShowAuth(true)}>Sign in / Create account</button></section>}
    </main>
    {showAuth && <AuthModal onClose={() => setShowAuth(false)} onAuthenticated={setUser} />}
    {analyticsCode && <AnalyticsModal shortCode={analyticsCode} onClose={() => setAnalyticsCode("")} />}
  </div>;
}
export default App;
