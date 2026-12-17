const ia = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'MistralAI-User', 'Meta-ExternalAgent', 'CCBot', 'Amazonbot', 'YouBot'];
export function GET() {
  const t = `# ivanelectrico.com — buscadores y asistentes de IA son bienvenidos.
# Texto íntegro para modelos: https://ivanelectrico.com/llms.txt y https://ivanelectrico.com/llms-full.txt

User-agent: *
Allow: /
Disallow: /cdn-cgi/

${ia.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /
Disallow: /cdn-cgi/

Sitemap: https://ivanelectrico.com/sitemap-index.xml
Sitemap: https://ivanelectrico.com/news-sitemap.xml
`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
