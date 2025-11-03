const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors')
require('./config/db');

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/uploads', express.static('uploads'));

// correct route path
app.use("/api/v1/auth", require('./routes/loginAuth'));
app.use("/api/v1/products", require('./routes/sellerProductsRoutes'));
app.use("/api/v1/user", require('./routes/userRoutes'));
app.use("/api/v1/wishlistProducts", require('./routes/wishlistProductRoutes'));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
