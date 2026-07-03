import { verifyToken } from '../utils/tokenUtil.js';
import { createLogger } from '../utils/loggerUtil.js';

const logger = createLogger('AUTH-MIDDLEWARE');

export const protectRoute = async (req, res, next) => {
    try {
        const authheader = req.headers.authorization;

        if (!authheader || !authheader.startsWith('Bearer ')) {
            logger.warn('Access denied: No token provided or invalid format');
            return res.status(401).json({ error: 'Access denied. No token provided.' });
        }

        const token = authheader.split(' ')[1];

        const decoded = await verifyToken(token);

        req.user = decoded;

        next(); 
    } catch (error) {
        logger.error(`Authentication failed: ${error.message}`);
        return res.status(401).json({ error: 'Invalid or expired token.' });
    }
};