const auth = require("basic-auth");

module.exports = (req, res, next) => {
  const user = auth(req);

  if (!user || user.name !== "admin" || user.pass !== "1234") {
    return res.status(401).send("Unauthorized");
  }

  next();
};