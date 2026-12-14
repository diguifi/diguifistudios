import { mkdir, readFile, writeFile } from 'node:fs/promises';

const path = 'src/data/games.json';
const games = JSON.parse(await readFile(path, 'utf8'));
await mkdir('public/imgs/catalog', { recursive: true });
const sources = {};
const queue = games.filter(game => game.img?.startsWith('https://img.itch.zone/'));
for (let index = 0; index < queue.length; index += 4) {
  await Promise.all(queue.slice(index, index + 4).map(async game => {
    const origin = game.img;
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(String(response.status));
      const type = response.headers.get('content-type') || '';
      if (!type.startsWith('image/')) throw new Error('Not an image');
      const extension = type.includes('jpeg') ? 'jpg' : type.includes('gif') ? 'gif' : type.includes('webp') ? 'webp' : 'png';
      const filename = game.id + '.' + extension;
      await writeFile('public/imgs/catalog/' + filename, new Uint8Array(await response.arrayBuffer()));
      game.img = 'imgs/catalog/' + filename;
      sources[filename] = { origin, project: game.title, treatment: 'Original source image downloaded without pixel modification.' };
      console.log('Localized ' + game.title);
    } catch (error) { console.log('Retained external image for ' + game.title + ': ' + error.message); }
  }));
}
await writeFile(path, JSON.stringify(games, null, 2) + '\n');
await writeFile('public/imgs/catalog/sources.json', JSON.stringify(sources, null, 2) + '\n');
