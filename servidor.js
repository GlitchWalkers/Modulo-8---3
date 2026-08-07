const { error } = require("console");
const express = require("express");
const morgan = require("morgan");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 1987;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const original = path.basename(file.originalname, ext);
    cb(null, `${original}-${Date.now()}${ext}`);
  }
});

const fileFilter = (_req, file, cb) => {
  const ok = /image\/(jpeg|png|gif)/.test(file.mimetype);
  ok ? cb(null, true) : cb(new Error('Tipo de archivo no permitido. Solo jpg, jpeg, png, gif.'));
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
});

app.post('/upload', upload.single("foto"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ ok: false, mensaje: "No se recibió una imagen válida" });
  }
  res.status(201).json({
    ok: true,
    mensaje: "Imagen subida",
    archivo: req.file.filename,
    ruta: `/uploads/${req.file.filename}`
  });
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ ok: false, mensaje: err.message });
  }
  if (err) {
    return res.status(415).json({ ok: false, mensaje: err.message });
  }
  res.status(500).json({ ok: false, mensaje: "Error interno" });
});

app.listen(PORT, () => {console.log(`Ejecutando en el puerto: ${PORT}`);});