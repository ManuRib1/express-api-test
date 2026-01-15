const express = require('express');
const router = express.Router();

const authRoutes = require('../../modules/v1/auth/auth.routes');
const uploadRoutes = require('./upload.routes');

router.use('/auth', authRoutes);
router.use('/upload', uploadRoutes);

module.exports = router;
