import upload from "../config/multer.js";

class FotoController {
  async store(req, res) {
    return upload(req, res, (e) => {
      if (e) {
        return res.status(400).json({
          errors: [e.code],
        });
      }

      res.json(req.file);
    });
  }
}

export default new FotoController();
