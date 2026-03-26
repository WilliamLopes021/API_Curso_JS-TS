import { fileURLToPath } from "url";
import { dirname, resolve, extname } from "path";
import multer from "multer";

const aleatorio = () => Math.floor(Math.random() * 10000 + 10000);

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const multerConfig = {
  filefilter: (req, file, cb) => {
    if (file.mimetype !== "image/png" || file.mimetype !== "image/jpeg") {
      return cb(new multer.MulterError("Arquivo precisa ser png ou jpeg."));
    }
  },
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, resolve(__dirname, "..", "..", "uploads"));
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}_${aleatorio()}${extname(file.originalname)}`);
    },
  }),
};

export default multer(multerConfig).single('file');
