import jwt from 'jsonwebtoken';
import { createLogger } from './loggerUtil.js';

const jwtKey = process.env.JWT_SECRET || 'your_fallback_podcast_secret_key';
const logger = createLogger('TOKEN-UTIL');

export const createToken = async (payload, expiresIn = '24h') => {
    try {
        logger.info(`Creating JWT token for user Role: ${payload.role}`);
        const token = jwt.sign(payload, jwtKey, { expiresIn });
        logger.debug(`Token created successfully. Expires in: ${expiresIn}`);
        return token;
    } catch (error) {
        logger.error(`Error creating token: ${error.message}`);
        throw error;
    }
};

export const verifyToken = async (token) => {
    try {
        logger.info('Verifying access token');
        const decoded = jwt.verify(token, jwtKey);
        logger.debug('Token verified successfully');
        return decoded;
    } catch (error) {
        logger.error(`Error verifying token: ${error.message}`);
        throw error;
    }
};