import { mkdir, writeFile } from 'node:fs/promises';

const fonts = [
  ['Tilt Warp', 'https://fonts.googleapis.com/css2?family=Tilt+Warp&display=swap', 'tilt-warp'],
  ['Nunito Sans', 'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&display=swap', 'nunito-sans']
];
await mkdir('public/fonts', { recursive: true });
for (const [family, url, name] of fonts) {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36' } });
  if (!response.ok) throw new Error(`Font CSS failed: ${family}, ${response.status}`);
  const css = await response.text();
  const latin = css.split('/* latin */').at(-1);
  const files = [...latin.matchAll(/url\((https:[^)]+)\)/g)].map(match => match[1]);
  if (!files.length) throw new Error(`No font file for ${family}`);
  const uniqueFiles = [...new Set(files)];
  for (const [index, fileUrl] of uniqueFiles.entries()) {
    const asset = await fetch(fileUrl);
    if (!asset.ok) throw new Error(`Font download failed: ${family}`);
    const extension = fileUrl.includes('.woff2') ? 'woff2' : 'ttf';
    const filename = `${name}${uniqueFiles.length > 1 ? `-${index}` : ''}.${extension}`;
    await writeFile(`public/fonts/${filename}`, new Uint8Array(await asset.arrayBuffer()));
    console.log(`${family}: public/fonts/${filename}`);
  }
  await writeFile(`.impeccable/build/${name}-source.css`, css);
}
