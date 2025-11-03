const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_in_env';
const TOKEN_EXPIRY = '1h'; 

function generateToken(user) {
    const payload = {
        userId: user._id,
        username: user.username
    };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

module.exports = { generateToken };
