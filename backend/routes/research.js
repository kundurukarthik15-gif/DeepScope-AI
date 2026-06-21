import express from 'express';
import researchAgent from '../services/researchAgent.js';

const router = express.Router();

// POST /api/research - Standard endpoint returning full JSON
router.post('/', async (req, res) => {
  const { query, mode = 'quick' } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  try {
    console.log(`[API] Starting research for: "${query}" in mode: "${mode}"`);
    const report = await researchAgent.runResearch(query, mode);
    return res.json(report);
  } catch (error) {
    console.error('[API] Research failed:', error);
    return res.status(500).json({
      error: 'Research execution failed',
      details: error.message
    });
  }
});

// GET /api/research/stream - Server-Sent Events (SSE) for live pipeline progress
router.get('/stream', async (req, res) => {
  const { query, mode = 'quick' } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  // Set headers for Server-Sent Events (SSE)
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });

  // Keep connection alive with simple heartbeat
  const heartbeat = setInterval(() => {
    res.write(':\n\n');
  }, 15000);

  try {
    console.log(`[API Stream] Starting streaming research for: "${query}" in mode: "${mode}"`);
    
    const report = await researchAgent.runResearch(query, mode, (stage, update) => {
      // Send progress updates to the client
      res.write(`data: ${JSON.stringify({ type: 'progress', stage, ...update })}\n\n`);
    });

    // Send final report
    res.write(`data: ${JSON.stringify({ type: 'complete', report })}\n\n`);
  } catch (error) {
    console.error('[API Stream] Research streaming failed:', error);
    res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
  } finally {
    clearInterval(heartbeat);
    res.end();
  }
});

export default router;
