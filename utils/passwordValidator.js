// returns true if password is strong enough
function isStrongPassword(password) {
    if (!password || typeof password !== 'string') return false;
    const minLength = 8;
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>[\]\\\/`~;:'+-=_]/.test(password);
    return password.length >= minLength && hasNumber && hasSpecial;
}

module.exports = { isStrongPassword };
