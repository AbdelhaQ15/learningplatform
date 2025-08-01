const { hash, compare } = require('bcrypt');


async function hashPassword(password) {
    
    const hashedPassword = await hash(password, 10);
    return hashedPassword;
}

async function comparePassword(stringPassword, hashedPassword) {
    const comparePassword = await compare(stringPassword, hashedPassword)
    return comparePassword;
}

module.exports = { hashPassword, comparePassword };