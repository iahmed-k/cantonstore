import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import cors from 'cors';
import { errorHandler } from './middlewares/error_handler.js';
import product_router from './routes/product_routes.js';
import review_router from './routes/review_routes.js';
import category_router from './routes/category_routes.js';
import order_router from './routes/order_routes.js';
import p_router from './routes/payment_routes.js';
import user_router from "./routes/user_routes.js";
import dbconnect from "./config/db.js";
import contact_router from "./routes/contact_routes.js";
import helmet from 'helmet';
import compression from 'compression';
import { verifyMailer } from "./utils/mailer.js";
const app = express();
const PORT = process.env.PORT || 5000;

console.log("Environment PORT:", process.env.PORT);
app.get('/', (req, res) => {
    res.send('api is working');
});

app.use(express.json());
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: [
    "http://localhost:5173",           // local frontend
    "https://cantonstore.vercel.app"   // deployed frontend
  ],
  credentials: true
}));
dbconnect();
verifyMailer();
app.use("/api/users", user_router);
app.use("/api/products", product_router);
app.use("/api", review_router);
app.use("/api/categories", category_router);
app.use("/api/orders", order_router);
app.use("/api/payments", p_router);
app.use("/api/contact", contact_router);
app.use(errorHandler);
dbconnect();
app.listen(PORT, () => console.log(`server is running on port ${PORT}`));