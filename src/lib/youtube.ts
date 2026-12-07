import estaticos from '../data/videos.json';

export type Video = { id: string; title: string; fecha?: string };
const CANAL = 'UC-09YB1AzkUn4bueV3ITHaQ';
let cache: Video[] | null = null;

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** Últimos vídeos del canal: feed RSS en el build + lista guardada como respaldo. */
export async function videos(): Promise<{ largos: Video[]; shorts: Video[] }> {
  if (!cache) {
    let feed: Video[] = [];
    try {
      const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CANAL}`);
      const xml = await r.text();
      feed = [...xml.matchAll(/<entry>[\s\S]*?<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<published>(.*?)<\/published>/g)]
        .map((m) => ({ id: m[1], title: decode(m[2]), fecha: m[3] }));
    } catch {}
    const vistos = new Set(feed.map((v) => v.id));
    cache = [...feed, ...(estaticos as Video[]).filter((v) => !vistos.has(v.id))];
  }
  const esShort = (v: Video) => /#shorts/i.test(v.title);
  return { largos: cache.filter((v) => !esShort(v)), shorts: cache.filter(esShort) };
}

export const miniatura = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
