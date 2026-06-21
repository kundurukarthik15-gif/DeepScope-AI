/**
 * Utility to rank and score search sources for research validity
 */
export function rankSources(sources) {
  if (!Array.isArray(sources)) return [];

  return sources.map(source => {
    let score = 0.70; // baseline credibility
    const url = (source.url || '').toLowerCase();
    
    // Domain credibility categorization
    if (url.includes('.gov') || url.includes('.edu') || url.includes('.org')) {
      score += 0.18; // authoritative domains
    }
    
    // Premium news / data publishers
    const premiumPublishers = [
      'reuters.com', 'bloomberg.com', 'statista.com', 'canalys.com', 
      'techcrunch.com', 'wsj.com', 'nytimes.com', 'ft.com', 'cnbc.com',
      'mckinsey.com', 'gartner.com', 'pitchbook.com', 'forbes.com', 'wikipedia.org'
    ];
    
    const isPremium = premiumPublishers.some(pub => url.includes(pub));
    if (isPremium) {
      score += 0.15;
    }

    // Adjust for blogs / social media
    const bloggingPlatforms = ['medium.com', 'blogspot.com', 'reddit.com', 'twitter.com', 'x.com', 'substack.com'];
    const isBlog = bloggingPlatforms.some(platform => url.includes(platform));
    if (isBlog) {
      score -= 0.15;
    }

    // Content length factor (snippet or scraped text density)
    if (source.snippet && source.snippet.length > 150) {
      score += 0.05;
    }

    // Clamp score between 0.4 and 0.98
    score = Math.max(0.40, Math.min(0.98, score));

    // Extract publisher name from URL if not present
    let publisher = source.publisher || '';
    if (!publisher && source.url) {
      try {
        const parsedUrl = new URL(source.url);
        publisher = parsedUrl.hostname.replace('www.', '');
      } catch (e) {
        publisher = 'Web Source';
      }
    }

    return {
      ...source,
      publisher,
      credibility: parseFloat(score.toFixed(2))
    };
  }).sort((a, b) => b.credibility - a.credibility);
}
