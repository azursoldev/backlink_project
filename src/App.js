import React, { useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import './App.css';

// List of backlink services provided by the client
const BACKLINK_SERVICES = [
  'https://searchenginereports.net/backlink-maker',
  'http://www.indexkings.com/',
  'https://www.backlinkr.net/',
  'http://www.imtalk.org/cmps_index.php?pageid=IMT-Website-Submitter',
  'http://sitowebinfo.com/back/',
  'https://useme.org/',
  'http://247backlinks.info/',
  'http://real-backlinks.com/en',
  'http://www.freebacklinkbuilder.net/',
  'https://smallseotools.com/backlink-maker/',
  'https://w3seo.info/backlink-maker',
  'https://sitechecker.pro/backlinks-generator/',
  'https://seo1seotools.com/',
  'https://free-backlinks.org/',
  'http://ping-my-url.net/',
  'https://freebacklinks.info/',
  'http://ping-my-url.com/beta.html',
  'http://free-backlinks.info/',
  'https://free-backlinks.net/free-backlink-generator.html',
  'http://sitowebinfo.com/back/',
  'http://buy-backlinks.info/free-backlinks/',
  'https://seo1seotools.com/free-backlink-generator.html',
  'http://freebacklinkgenerator.net/free-backlink-generator.html',
  'https://buy-backlinks.net/free-backlink-generator.html',
  'https://addurl.official.my/',
  'http://100downloads.xyz/edugov/',
  'https://smartseotools.org/backlink-maker',
  'https://sitowebinfo.com/back/',
  'http://connectionbuilder.co.uk/',
  'https://www.duplichecker.com/backlink-maker.php',
  'https://seowagon.com/backlink-maker',
  'http://bulklink.org/',
  'https://www.coderduck.com/backlink-maker',
  'https://www.xwebtools.com/backlink-generator/',
  'https://www.w3era.com/tool/backlink-maker/'
];

function App() {
  const [urlKeywordPairs, setUrlKeywordPairs] = useState([
    { url: '', keywords: '' }
  ]);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Add new URL/keyword pair
  const addUrlKeywordPair = () => {
    setUrlKeywordPairs([...urlKeywordPairs, { url: '', keywords: '' }]);
  };

  // Remove URL/keyword pair
  const removeUrlKeywordPair = (index) => {
    if (urlKeywordPairs.length > 1) {
      const newPairs = urlKeywordPairs.filter((_, i) => i !== index);
      setUrlKeywordPairs(newPairs);
    }
  };

  // Update URL/keyword pair
  const updateUrlKeywordPair = (index, field, value) => {
    const newPairs = [...urlKeywordPairs];
    newPairs[index][field] = value;
    setUrlKeywordPairs(newPairs);
  };

  // Validate URL format
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  // Generate backlinks using the backend API
  const generateBacklinks = async () => {
    // Clear previous results and messages
    setResults([]);
    setError('');
    setSuccess('');

    // Validate inputs
    const validPairs = urlKeywordPairs.filter(pair => 
      pair.url.trim() && pair.keywords.trim() && isValidUrl(pair.url.trim())
    );

    if (validPairs.length === 0) {
      setError('Please provide at least one valid URL and keywords.');
      return;
    }

    setIsLoading(true);

    try {
      // Call the backend API
      const response = await fetch('http://localhost:5000/api/generate-backlinks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          urlKeywordPairs: validPairs
        })
      });

      const data = await response.json();

      if (data.success) {
        // Transform the results to match our frontend format
        const transformedResults = data.results.map((result, index) => ({
          id: Date.now() + index,
          originalUrl: result.originalUrl,
          keywords: result.keywords,
          backlinkUrl: result.backlinkUrl,
          service: result.service,
          status: 'success',
          timestamp: new Date(result.timestamp).toLocaleTimeString()
        }));

        setResults(transformedResults);
        setSuccess(`Successfully generated ${data.totalGenerated} backlinks!`);
        
        if (data.errors && data.errors.length > 0) {
          console.warn('Some services failed:', data.errors);
        }
      } else {
        setError(data.error || 'Failed to generate backlinks');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to connect to the server. Please make sure the backend is running on port 5000.');
    } finally {
      setIsLoading(false);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setSuccess('Backlink URL copied to clipboard!');
      setTimeout(() => setSuccess(''), 3000);
    });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🔗 Backlink Generator</h1>
        <p>Generate backlinks for your websites using multiple backlink services</p>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '20px', color: '#333' }}>URL & Keywords</h2>
        
        {urlKeywordPairs.map((pair, index) => (
          <div key={index} className="url-keyword-pair">
            <div className="form-group">
              <label>Website URL {index + 1}</label>
              <input
                type="url"
                placeholder="https://example.com"
                value={pair.url}
                onChange={(e) => updateUrlKeywordPair(index, 'url', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Keywords (comma-separated)</label>
              <input
                type="text"
                placeholder="keyword1, keyword2, keyword3"
                value={pair.keywords}
                onChange={(e) => updateUrlKeywordPair(index, 'keywords', e.target.value)}
              />
            </div>
            {urlKeywordPairs.length > 1 && (
              <button
                type="button"
                className="remove-button"
                onClick={() => removeUrlKeywordPair(index)}
                title="Remove this URL/keyword pair"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="add-button"
          onClick={addUrlKeywordPair}
        >
          <Plus size={20} />
          Add More URLs & Keywords
        </button>

        <button
          type="button"
          className="generate-button"
          onClick={generateBacklinks}
          disabled={isLoading}
        >
          {isLoading ? 'Generating Backlinks...' : 'Generate Backlinks'}
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {isLoading && (
        <div className="card">
          <div className="loading">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏳</div>
            Generating backlinks from {BACKLINK_SERVICES.length} services...
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="card results-section">
          <div className="results-header">
            <h2 style={{ margin: 0, color: '#333' }}>Generated Backlinks</h2>
            <div className="results-count">
              Total: {results.length} backlinks
            </div>
          </div>
          
          <div className="results-list">
            {results.map((result) => (
              <div key={result.id} className="result-item">
                <div>
                  <div className="result-url">
                    <a 
                      href={result.backlinkUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {result.backlinkUrl}
                      <ExternalLink size={14} style={{ marginLeft: '5px' }} />
                    </a>
                  </div>
                  <div className="result-source">
                    <strong>Original URL:</strong> {result.originalUrl} | 
                    <strong> Keywords:</strong> {result.keywords} | 
                    <strong> Service:</strong> {result.service} | 
                    <strong> Time:</strong> {result.timestamp}
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(result.backlinkUrl)}
                  style={{
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
