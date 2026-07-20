// ═══════════════════════════════════════════════════════════════
// CLOUDFLARE WORKER — AI Backend for Rebrandable Fitness App
// Free tier: 100K requests/day, Workers AI included
// ═══════════════════════════════════════════════════════════════

export default {
  async fetch(request, env, ctx) {
    // CORS headers — allow the HTML file to call from anywhere
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'POST only' }), { 
        status: 405, headers: corsHeaders 
      });
    }

    try {
      const body = await request.json();
      const { messages } = body;

      if (!messages || !Array.isArray(messages)) {
        return new Response(JSON.stringify({ error: 'messages array required' }), { 
          status: 400, headers: corsHeaders 
        });
      }

      // Call Cloudflare Workers AI — completely free, no API key needed
      const aiResponse = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: messages
      });

      return new Response(JSON.stringify({ 
        response: aiResponse.response,
        model: '@cf/meta/llama-3.1-8b-instruct'
      }), { headers: corsHeaders });

    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { 
        status: 500, headers: corsHeaders 
      });
    }
  }
};
