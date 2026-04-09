import fs from 'node:fs';
import path from 'node:path';

const toBool = [() => true, () => false];

export async function prepareFile(staticPath, url) {
    const paths = [staticPath, url];
    if (url.endsWith('/')) paths.push('index.html');
    const file = path.join(...paths);
    const pathTraversal = !file.startsWith(staticPath);
    const exists = await fs.promises.access(file).then(...toBool);
    const found = !pathTraversal && exists;
    const streamPath = found ? file : path.join(staticPath, '404.html');
    const stream = fs.createReadStream(streamPath);
    const ext = path.extname(file).slice(1).toLowerCase();
    return { found, stream, ext };
}