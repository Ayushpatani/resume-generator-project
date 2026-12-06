import multer from 'multer';

// Vercel instances have ephemeral/read-only application filesystems.
// Keep uploads in memory and pass buffers directly to PDF parsing/ImageKit.
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf" || file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and image files are allowed"), false);
    }
  },
  limits: { fileSize: 2 * 1024 * 1024 }
});

export default upload;
