const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const model = require('./auth.model');
const { JWT_SECRET } = require('../../../config/jwt');

exports.register = async (data = {}) => {
    const { email, password } = data;
    if (await model.findByEmail(email))
        throw new Error('User exists');

    const hash = await bcrypt.hash(password, 10);
    return model.create({ email, password: hash });
};

exports.login = async ({ email, password }) => {
    const user = await model.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Invalid credentials');

    return jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: '1h' }
    );
};
