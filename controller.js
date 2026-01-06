const model = require('./model');

exports.getUsers = (req, res) => {
    res.json(model.getAll());
};

exports.createUser = (req, res) => {
    res.status(201).json(model.create(req.body));
};
