import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
  getMyItems,
  matchForItem,
} from '../controllers/itemController.js';
import { protect } from '../middleware/authMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

const router = express.Router();

router.post('/', protect, upload.single('image'), createItem);
router.get('/', getItems);
router.get('/my-items', protect, getMyItems);
router.get('/match/:id', matchForItem);
router.get('/:id', getItem);
router.patch('/:id', protect, upload.single('image'), updateItem);
router.delete('/:id', protect, deleteItem);

export default router;
