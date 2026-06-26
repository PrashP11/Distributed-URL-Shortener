import './App.css';
import UrlForm from './components/UrlForm';

function App() {
	return (
		<div className="app">
			<div className="background"></div>
			<div className="container">
				<h1>🔗 Distributed URL Shortener</h1>

				<p className="subtitle">
					Generate short, secure and shareable URLs instantly.
				</p>
				<UrlForm />
			</div>
		</div>
	);
}

export default App;