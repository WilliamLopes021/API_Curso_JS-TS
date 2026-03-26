import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function (req, res, next) {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({
      errors: ["Login é obrigatório."],
    });
  }

  const [text, token] = authorization.split(" ");

  try {
    const { email, id } = jwt.verify(token, process.env.JWT_SECRET);
    [req.userId, req.userEmail] = [id, email];

    const user = await User.findOne({
      where: { id, email },
    });

    if (!user) {
      res.status(401).json({
        errors: ["Usuário inválido."],
      });
    }

    return next();
  } catch (e) {
    res.status(401).json({
      errors: ["Token inválid ou expirado."],
    });
  }
}
