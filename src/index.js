import 'dotenv/config';
import { logger } from './lib/logger.js';

import { createServer } from './core/server.js';
import { PORT } from './config/index.js';
import { connectDB, disconnectDB } from './config/database.js';
import { initServices } from './services/index.js';

try {
    const db = await connectDB();
    initServices(db);
} catch (err) {
    logger.error('Database connection failed', { message: err.message, stack: err.stack });
    process.exit(1);
}

const server = createServer();

server.listen(PORT, () => {
    logger.info(`Server started on port ${PORT}`);
});

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

let isShuttingDown = false;

async function shutdown() {
    if (isShuttingDown) return;
    isShuttingDown = true;

    await new Promise(resolve => {
        server.close(resolve);
    });
    
    logger.info(`Server on port ${PORT} closed successfully`);

    let exitCode = 0;

    try {
        await disconnectDB();
    } catch (err) {
        logger.error('Database disconnection error', { message: err.message, stack: err.stack });
        exitCode = 1;
    }

    await logger.close();

    process.exit(exitCode);
}