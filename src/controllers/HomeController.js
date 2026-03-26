// import HomeService from "../services/HomeService.js";
import Aluno from "../models/Aluno.js";

class HomeController {
  async index(req, res) {

    res.status(200).json('uou');
  }
}

export default new HomeController();
