import User from "../models/User.js";
import comparesKeys from "../utils/comparesKeys.js";

class UserController {
  async store(req, res) {
    try {
      const novoUser = await User.create(req.body);
      const { id, nome, email = novoUser } = novoUser;

      res.status(200).json({ id, nome, email });
    } catch (e) {
      res.status(400).json({ errors: e.errors.map((err) => err.message) });
    }
  }

  async index(req, res) {
    try {
      const users = await User.findAll({ attributes: ["id", "nome", "email"] });
      return res.status(200).json(users);
    } catch (_) {
      return res.json(null);
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);

      const { nome, email } = user;
      res.status(200).json({ id, nome, email });
    } catch (_) {
      res.json(null);
    }
  }

  async update(req, res) {
    try {
      if (!req.userId) {
        return res.status(400).json({
          errors: ["ID não enviado."],
        });
      }

      const user = await User.findByPk(req.userId);

      if (!user) {
        return res.status(400).json({
          errors: ["Usuário não existe."],
        });
      }

      // if (!comparesKeys(req.body, user.dataValues)) {
      //   return res.status(404).json({
      //     message: {
      //       sent: req.body,
      //       accepted: user.dataValues,
      //     },
      //     errors: ["Campos selecionados inválidos."],
      //   });
      // }

      const uptdUser = await user.update(req.body);
      const { id, nome, email } = uptdUser;

      res.status(200).json({ id, nome, email });
    } catch (e) {
      res.json({ res: null, error: e.message });
    }
  }
  async delete(req, res) {
    try {
      if (!req.userId) {
        return res.status(400).json({
          errors: ["ID não enviado."],
        });
      }

      const user = await User.findByPk(req.userId);

      if (!user) {
        return res.status(400).json({
          errors: ["Usuário não existe."],
        });
      }
      await user.destroy();

      res.status(200).json({
        success: `Usuário de nome ${user.nome} deletado com sucesso.`,
      });
    } catch (e) {
      res.json({ res: null, error: e.message });
    }
  }
}

export default new UserController();
