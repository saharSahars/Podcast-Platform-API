import defaultLogger from '../utils/loggerUtil.js';

export const errorHandler = (err, req, res, next) => {
    defaultLogger.error(`[GLOBAL ERROR] ${err.stack || err.message}`);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        error: message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};