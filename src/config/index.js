import path from 'node:path';
import { getProjectRoot } from '../utils/getProjectRoot.js';

const root = getProjectRoot();

export const PATHS = {
    static: path.join(root, 'static'),
    root,
};

export const PORT = process.env.PORT ?? 3000;