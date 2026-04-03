import express from 'express';
import multer from 'multer';
import authMiddleWare from '../Middleware/authMiddleWare.js';
import cloudinary from '../config/cloudinary.js';

const router = express.Router();

const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'video/mp4',
    'video/webm',
    'video/quicktime',
];

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
        if (!allowedTypes.includes(file.mimetype)) {
            return cb(new Error('Unsupported file type'));
        }

        cb(null, true);
    },
});

router.post('/', authMiddleWare, upload.single('file'), async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const isVideo = req.file.mimetype.startsWith('video/');
        const uploadResult = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: 'social-media-app',
                    resource_type: isVideo ? 'video' : 'image',
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(result);
                },
            );

            uploadStream.end(req.file.buffer);
        });

        res.status(200).json({
            message: 'File uploaded successfully',
            url: uploadResult.secure_url,
            public_id: uploadResult.public_id,
            resource_type: uploadResult.resource_type,
        });
    } catch (error) {
        next(error);
    }
});


export default router;