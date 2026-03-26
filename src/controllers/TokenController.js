import User from "../models/User.js";
import jwt from "jsonwebtoken";

class TokenController {
  async store(req, res) {
    try {
      const { email = "", password = "" } = req.body;

      if (!email || !password) {
        return res.status(401).json({
          errors: ["Credenciais inválidas."],
        });
      }

      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(401).json({
          errors: ["Usuário não existe."],
        });
      }

      const isValid = await user.passwordIsValid(password);

      if (!isValid) {
        return res.status(401).json({
          errors: ["Senha inválida."],
        });
      }

      const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRATION,
      });

      res.status(200).json({ token });
    } catch (e) {
      res.json(e);
    }
  }
}

export default new TokenController();
