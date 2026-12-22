import { useState, type SubmitEvent } from 'react';
import './App.css';



function App() {
  /** Submit Form functions */
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault(); // prevents a page reload
    const API_URL = import.meta.env.VITE_API_URL;
    setError('');
    setShortUrl('');
    setLoading(true);
    setCopied(false);
    console.log(`${API_URL}/api/urls`);

    try {
      const response = await fetch(`${API_URL}/api/urls`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify({
          originalUrl: originalUrl.trim()
        }),
      });

      const result = await response.json();
      console.log(result);

      if (!response.ok) {
        setError(result.data?.message ?? "Unable to shorten URL.");
        return;
      }
      setShortUrl(result.shortUrl);

    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }

  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
    } catch  {
      setError("Unable to copy short URL to clipboard. Please copy the link manually.");
    }
  }

  /** UI interface */
  return (
    <main className="container">
      <section className="card">
        <h1>URL Shortener</h1>

        <p>Shorten your long URLs in seconds.</p>

        <form id='URLform' onSubmit={handleSubmit}>
          <input
            type='url'
            aria-label='Original URL'
            placeholder='https://example.com'
            value={originalUrl}
            onChange={(event) => {
              setOriginalUrl(event.target.value)
              setError('')
              setShortUrl('')
              setCopied(false)
            }} 
            required
            maxLength={2048}
            disabled={loading}
          >
          </input>

          <button type='submit' disabled={loading}>
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>

        { error && (
          <p className='error' role='alert'>
            {error}
          </p>
        )}

        { shortUrl && (
          <div className='result'>
            <a 
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {shortUrl}
            </a>

            <button type='button' onClick={handleCopyLink}>
            { copied ? "Copied!" : "Copy"}
            </button>

          </div>
        )}

      </section>
    </main>
  );
}

export default App;