import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const authMiddleWare = async (req, res, next) => {
    try {
        const secret = process.env.JWT_KEY;

        if (!secret) {
            return res.status(500).json({ message: 'JWT secret is not configured' });
        }

        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing authorization token' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, secret);

        if (!decoded?.id) {
            return res.status(401).json({ message: 'Invalid authorization token' });
        }

        req.authUserId = decoded.id;
        req.body._id = req.body._id || decoded.id;

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}


export default authMiddleWare;