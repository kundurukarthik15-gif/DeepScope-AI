import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = 'https://api.context.dev/v1';

class ContextClient {
  constructor() {
    this.apiKey = process.env.CONTEXT_API_KEY;
    if (!this.apiKey) {
      console.warn('⚠️ WARNING: CONTEXT_API_KEY is not defined in the environment. ContextClient will run in demo/offline mode.');
    }
  }

  getHeaders() {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * Performs a web search using Context.dev
   * @param {string} query Search query
   * @param {number} limit Maximum number of results
   */
  async searchWeb(query, limit = 5) {
    if (!this.apiKey) {
      console.log(`[ContextClient] Demo search for: "${query}"`);
      return this.getMockSearchResults(query);
    }

    try {
      console.log(`[ContextClient] Searching for: "${query}" (limit: ${limit})`);
      const response = await fetch(`${BASE_URL}/web/search`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ query, limit })
      });

      if (!response.ok) {
        throw new Error(`Context.dev API search failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('[ContextClient] Error in searchWeb:', error.message);
      // Fallback to mock search results to ensure app stays functional
      return this.getMockSearchResults(query);
    }
  }

  /**
   * Scrapes a URL and returns LLM-ready clean Markdown
   * @param {string} url Website URL to scrape
   */
  async scrapeUrl(url) {
    if (!this.apiKey) {
      console.log(`[ContextClient] Demo scrape for: ${url}`);
      return `### Demo Scraped Content for ${url}\nThis is placeholder scraped content representing a summary of the website. Connect a valid Context.dev API key to fetch live data.`;
    }

    try {
      console.log(`[ContextClient] Scraping URL: ${url}`);
      // Try scrape markdown endpoint
      const response = await fetch(`${BASE_URL}/scrape/markdown?url=${encodeURIComponent(url)}`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        // Try fallback to /web/scrape/markdown
        console.log('[ContextClient] Retrying with alternative scrape endpoint...');
        const retryResponse = await fetch(`${BASE_URL}/web/scrape/markdown?url=${encodeURIComponent(url)}`, {
          method: 'GET',
          headers: this.getHeaders()
        });
        
        if (!retryResponse.ok) {
          throw new Error(`Scraping failed: ${retryResponse.status}`);
        }
        
        const text = await retryResponse.text();
        return text;
      }

      const text = await response.text();
      return text;
    } catch (error) {
      console.error(`[ContextClient] Error scraping ${url}:`, error.message);
      return `Error retrieving content from ${url}: ${error.message}`;
    }
  }

  /**
   * Retrieves brand data (logo, colors, socials) by domain
   * @param {string} domain Domain name (e.g. apple.com)
   */
  async getBrandData(domain) {
    if (!this.apiKey) {
      return this.getMockBrandData(domain);
    }

    try {
      console.log(`[ContextClient] Fetching brand data for domain: ${domain}`);
      const response = await fetch(`${BASE_URL}/brand/retrieve?domain=${encodeURIComponent(domain)}`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error(`Brand retrieve failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`[ContextClient] Error getting brand data for ${domain}:`, error.message);
      return this.getMockBrandData(domain);
    }
  }

  /**
   * Captures a screenshot of a website
   * @param {string} url Website URL
   */
  async getScreenshot(url) {
    if (!this.apiKey) {
      return { screenshotUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60' };
    }

    try {
      console.log(`[ContextClient] Capturing screenshot for URL: ${url}`);
      const response = await fetch(`${BASE_URL}/brand/screenshot?url=${encodeURIComponent(url)}`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error(`Screenshot capture failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`[ContextClient] Error capturing screenshot for ${url}:`, error.message);
      return { screenshotUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60' };
    }
  }

  /**
   * Asks a natural-language query about a URL
   * @param {string} url Target URL
   * @param {string} prompt Extraction query
   */
  async extractStructuredData(url, prompt) {
    if (!this.apiKey) {
      return { answer: 'Demo extraction result.' };
    }

    try {
      console.log(`[ContextClient] Extracting data from ${url} with prompt: "${prompt}"`);
      const response = await fetch(`${BASE_URL}/brand/ai/query`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ url, query: prompt })
      });

      if (!response.ok) {
        throw new Error(`AI query extraction failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`[ContextClient] Error extracting structured data from ${url}:`, error.message);
      return { error: error.message };
    }
  }

  // --- MOCK DATA FALLBACKS ---

  getMockSearchResults(query) {
    const q = query.toLowerCase();
    if (q.includes('airpod') || q.includes('apple')) {
      return [
        { title: 'Apple AirPods Shipment and Sales Estimates 2026', url: 'https://www.statista.com/statistics/airpods-sales-worldwide/', snippet: 'AirPods shipped an estimated 82 million units globally, capturing a dominant share in the TWS earbud market.' },
        { title: 'Canalys Wearables Market Share Report Q4', url: 'https://www.canalys.com/newsroom/wearable-band-market-share', snippet: 'Apple wearables segment including Apple Watch and AirPods saw strong performance with AirPods leading shipments.' },
        { title: 'Apple Wearables Revenue Hits Record High', url: 'https://www.bloomberg.com/apple-earnings-wearables', snippet: 'Apple Wearables, Home, and Accessories division reported revenue of $39.8 billion. AirPods represent roughly 35% of this division.' }
      ];
    }
    if (q.includes('tesla') || q.includes('robotaxi')) {
      return [
        { title: 'Tesla Cybercab and Robotaxi Unveiling Event Details', url: 'https://www.tesla.com/cybercab', snippet: 'Tesla announced Cybercab, a dedicated autonomous robotaxi built on the next-gen platform, priced below $30,000.' },
        { title: 'Tesla Full Self-Driving (Supervised) Milestones', url: 'https://www.reuters.com/business/autos/tesla-fsd-robotaxi-timeline', snippet: 'Tesla plans to roll out unsupervised FSD in California and Texas by 2026. Production of the Cybercab is scheduled to begin in late 2026.' }
      ];
    }
    if (q.includes('startup') || q.includes('funding')) {
      return [
        { title: 'The Largest AI Startup Funding Rounds of 2026', url: 'https://techcrunch.com/2026/ai-funding-rounds', snippet: 'Generative AI startups dominated venture capital in 2026. CognitiveLabs secured $4.2 billion, followed by CoreWeave and xAI.' },
        { title: 'PitchBook Emerging Tech Research: Artificial Intelligence', url: 'https://pitchbook.com/news/reports/ai-funding', snippet: 'Venture capital funding for AI companies surpassed $85 billion in 2026, driven by infrastructure scale-ups and custom foundation models.' }
      ];
    }
    return [
      { title: `Search results for ${query}`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`, snippet: `General information regarding ${query}. Details are extracted from academic, news, and industrial publications.` },
      { title: `Market Analysis on ${query}`, url: `https://www.mckinsey.com/industries/semiconductors/our-insights`, snippet: `A comprehensive strategic review of key dynamics, consumer patterns, and projections affecting ${query}.` }
    ];
  }

  getMockBrandData(domain) {
    const d = domain.toLowerCase();
    if (d.includes('apple')) {
      return {
        domain: 'apple.com',
        name: 'Apple Inc.',
        logo: 'https://logo.clearbit.com/apple.com',
        colors: ['#000000', '#ffffff', '#8e8e93'],
        fonts: ['SF Pro', 'Helvetica Neue'],
        socials: { twitter: 'https://twitter.com/apple', linkedin: 'https://linkedin.com/company/apple' }
      };
    }
    if (d.includes('tesla')) {
      return {
        domain: 'tesla.com',
        name: 'Tesla Inc.',
        logo: 'https://logo.clearbit.com/tesla.com',
        colors: ['#cc0000', '#000000', '#ffffff'],
        fonts: ['Gotham', 'Arial'],
        socials: { twitter: 'https://twitter.com/tesla', linkedin: 'https://linkedin.com/company/tesla' }
      };
    }
    // General fallback
    return {
      domain,
      name: domain.split('.')[0].toUpperCase(),
      logo: `https://logo.clearbit.com/${domain}`,
      colors: ['#09091f', '#06b6d4', '#8b5cf6'],
      fonts: ['Inter'],
      socials: {}
    };
  }
}

export default new ContextClient();
