/**
 * Utility to extract structured facts, timelines, and statistics from scraped markdown/text
 */

export function extractStatsFromText(text, queryDomain = '') {
  const stats = [];
  const highlights = [];
  const timeline = [];

  if (!text || typeof text !== 'string') {
    return { stats, highlights, timeline };
  }

  // Split text into sentences/lines
  const lines = text.split(/[.\n]+/);
  
  // Heuristic patterns
  const numberPattern = /(\$?\d+(?:\.\d+)?\s*(?:million|billion|trillion|percent|%|units|users|million units|GB|fps|employees))/i;
  const yearPattern = /\b(201\d|202\d|2030)\b/;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.length < 20 || trimmed.length > 200) return;

    // Check for statistics
    const numberMatch = trimmed.match(numberPattern);
    const yearMatch = trimmed.match(yearPattern);

    if (numberMatch && numberMatch[1]) {
      const value = numberMatch[1];
      const year = yearMatch ? yearMatch[1] : new Date().getFullYear().toString();
      
      // Build a label by getting text around the match
      let label = trimmed
        .replace(numberMatch[0], '')
        .replace(yearMatch ? yearMatch[0] : '', '')
        .replace(/^(estimated|approximate|about|around|estimated at|in|for|the|a|an)\s+/i, '')
        .trim();
      
      if (label.length > 50) {
        label = label.substring(0, 47) + '...';
      }

      // Check for duplicates
      if (label && !stats.some(s => s.label.toLowerCase() === label.toLowerCase())) {
        stats.push({
          label: label.charAt(0).toUpperCase() + label.slice(1),
          value: value,
          source: queryDomain || 'Web Extraction',
          year: year
        });
      }
    }

    // Check for timeline candidates
    if (yearMatch && (trimmed.includes('released') || trimmed.includes('launched') || trimmed.includes('announced') || trimmed.includes('started') || trimmed.includes('founded') || trimmed.includes('acquired') || trimmed.includes('plan') || trimmed.includes('schedule'))) {
      const year = yearMatch[1];
      let event = trimmed;
      if (event.length > 100) event = event.substring(0, 97) + '...';
      
      if (!timeline.some(t => t.event === event)) {
        timeline.push({
          date: year,
          event: event.charAt(0).toUpperCase() + event.slice(1)
        });
      }
    }

    // Highlight candidate (important facts)
    if (trimmed.includes('first') || trimmed.includes('largest') || trimmed.includes('most') || trimmed.includes('leading') || trimmed.includes('record') || trimmed.includes('significantly') || trimmed.includes('Apple') || trimmed.includes('Tesla')) {
      if (highlights.length < 6 && !highlights.includes(trimmed)) {
        highlights.push(trimmed.charAt(0).toUpperCase() + trimmed.slice(1));
      }
    }
  });

  return {
    stats: stats.slice(0, 6),
    highlights: highlights.slice(0, 5),
    timeline: timeline.sort((a, b) => parseInt(a.date) - parseInt(b.date)).slice(0, 5)
  };
}
