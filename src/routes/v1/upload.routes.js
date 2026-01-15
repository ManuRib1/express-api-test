const express = require('express');
const router = express.Router();
const upload = require('../../middlewares/upload.middleware');
const authMiddleware = require('../../middlewares/auth.middleware');

/**
 * @swagger
 * /upload:
 *   post:
 *     summary: Upload une image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Image uploadée
 */
// router.post(
//     '/',
//     authMiddleware,
//     upload.single('image'),
//     (req, res) => {
//         if (!req.file) {
//             return res.status(400).json({ message: 'Aucun fichier' });
//         }
//
//         res.status(201).json({
//             filename: req.file.filename,
//             url: `/uploads/${req.file.filename}`
//         });
//     }
// );

router.post(
    '/',
    authMiddleware,
    upload.single('image'),
    (req, res) => {
        console.log('FILE:', req.file);
        console.log('BODY:', req.body);

        if (!req.file) {
            return res.status(400).json({ message: 'Aucun fichier' });
        }

        res.status(201).json({
            filename: req.file.filename,
            url: `/uploads/${req.file.filename}`
        });
    }
);


module.exports = router;
