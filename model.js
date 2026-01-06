const users = require('./users.json');

exports.getAll = () => users;

exports.create = (data) => {
    const user = {
        id: users.length + 1,
        ...data
    };

    users.push(user);
    return user;
};
