const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../../../../users.json');

const read = () =>
    JSON.parse(fs.readFileSync(filePath, 'utf8'));

const write = (data) =>
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.findByEmail = (email) =>
    read().find(u => u.email === email);

exports.create = (userData) => {
    const users = read();
    const user = { id: users.length + 1, ...userData };
    users.push(user);
    write(users);
    return user;
};
