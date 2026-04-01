const authMiddleware = require('./authMiddleware');

module.exports = function(role) {
    return function(req, res, next) {
        authMiddleware(req, res, () => {
            if (req.user.role !== role) {
                return res.status(403).json({message: "Нет доступа"});
            }
            next();
        });
    };
}
