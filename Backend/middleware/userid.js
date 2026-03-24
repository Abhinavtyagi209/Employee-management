const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies); // DEBUG

    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ error: "No token" });
    }

    const decoded = jwt.verify(token, "StackCartSecretKey");

    req.userID = decoded.id;

    console.log("UserID:", req.userID); // 

    next();
  } catch (err) {
    console.error("Auth Error:", err.message);
    return res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = auth;