const express = require('express');
const router = express.Router();
const authController = require('./src/modules/v1/auth/auth.controller');


router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

router.get('/profile', authMiddleware, (req, res) => {
    res.json({ message: 'Accès autorisé', user: req.user });
});

module.exports = router;
