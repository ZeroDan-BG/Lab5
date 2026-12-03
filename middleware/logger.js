const loggerMiddleware = (req, res, next) => {
    const date = new Date () .toLocaleDateString();
    console.log(`[${date}] ${req.method} requete recue sur l'URL : ${req.url}`);

    next();
};

module.exports = loggerMiddleware;