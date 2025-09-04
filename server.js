const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// List of backlink services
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

// Simulate backlink generation for a single service
async function generateBacklinkForService(service, url, keywords) {
  try {
    // In a real implementation, you would make actual API calls to these services
    // For now, we'll simulate the process
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 500));
    
    // Simulate success/failure (80% success rate)
    if (Math.random() > 0.2) {
      const backlinkUrl = `${service}?url=${encodeURIComponent(url)}&keywords=${encodeURIComponent(keywords)}`;
      return {
        success: true,
        backlinkUrl: backlinkUrl,
        service: service,
        originalUrl: url,
        keywords: keywords,
        timestamp: new Date().toISOString()
      };
    } else {
      return {
        success: false,
        error: 'Service temporarily unavailable',
        service: service
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error.message,
      service: service
    };
  }
}

// API endpoint to generate backlinks
app.post('/api/generate-backlinks', async (req, res) => {
  try {
    const { urlKeywordPairs } = req.body;
    
    if (!urlKeywordPairs || !Array.isArray(urlKeywordPairs) || urlKeywordPairs.length === 0) {
      return res.status(400).json({ error: 'Please provide at least one URL/keyword pair' });
    }

    const results = [];
    const errors = [];

    // Process each URL/keyword pair
    for (const pair of urlKeywordPairs) {
      const { url, keywords } = pair;
      
      if (!url || !keywords) {
        errors.push(`Invalid pair: URL or keywords missing`);
        continue;
      }

      // Generate backlinks for all services
      const servicePromises = BACKLINK_SERVICES.map(service => 
        generateBacklinkForService(service, url, keywords)
      );

      const serviceResults = await Promise.all(servicePromises);
      
      // Filter successful results
      const successfulResults = serviceResults.filter(result => result.success);
      results.push(...successfulResults);
      
      // Collect errors
      const failedResults = serviceResults.filter(result => !result.success);
      errors.push(...failedResults.map(result => `${result.service}: ${result.error}`));
    }

    res.json({
      success: true,
      results: results,
      totalGenerated: results.length,
      errors: errors,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating backlinks:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    services: BACKLINK_SERVICES.length
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backlink Generator API running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
