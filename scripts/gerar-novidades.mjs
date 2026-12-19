// Gera novidades.json com as últimas releases de tradução de cada jogo.
// Roda na Action .github/workflows/novidades.yml; local: node scripts/gerar-novidades.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const sources = JSON.parse(readFileSync(new URL("novidades-sources.json", root), "utf8"));
const perGame = sources.per_game ?? 3;
const headers = {
  "User-Agent": "gacha-hub-novidades",
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN } : {}),
};

const getJson = async (url) => {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(r.status + " em " + url);
  return r.json();
};

const entries = [];
for (const game of sources.games) {
  try {
    const rels = await getJson("https://api.github.com/repos/" + game.repo + "/releases?per_page=" + perGame);
    for (const rel of rels.slice(0, perGame)) {
      entries.push({
        game_id: game.id,
        game_title: game.title,
        accent: game.accent ?? "#3B82F6",
        tag: rel.tag_name,
        name: rel.name ?? rel.tag_name,
        published_at: rel.published_at ?? "",
        body: rel.body ?? "",
        html_url: rel.html_url,
        downloads: (rel.assets ?? []).reduce((a, x) => a + (x.download_count ?? 0), 0),
      });
    }
  } catch (e) {
    // Um jogo fora do ar não derruba o feed dos outros.
    console.error("pulou " + game.repo + ": " + e.message);
  }
}
entries.sort((a, b) => (b.published_at || "").localeCompare(a.published_at || ""));
const feed = { updated_at: new Date().toISOString(), entries };
writeFileSync(new URL("novidades.json", root), JSON.stringify(feed, null, 2) + "\n");
console.log(entries.length + " entradas de " + sources.games.length + " jogos");
