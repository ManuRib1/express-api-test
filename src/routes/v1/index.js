const express = require('express');
const router = express.Router();

const authRoutes = require('../../modules/v1/auth/auth.routes');

router.use('/auth', authRoutes);

module.exports = router;
