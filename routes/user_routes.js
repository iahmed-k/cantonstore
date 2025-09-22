import Router from 'express';
import { login, signup } from '../controllers/user_controller.js';
import { protect } from '../middlewares/authentication.js';
import { getAdminAnalytics } from '../controllers/anaylytics_controller.js';
import { adminOnly } from '../middlewares/authorization.js';


const user_router= Router();
user_router.get("/analytics", protect, adminOnly, getAdminAnalytics);

user_router.post('/signup', signup);
user_router.post('/login', login);

export default user_router;