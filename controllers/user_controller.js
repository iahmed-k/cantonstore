import jwt from 'jsonwebtoken';
import User_Model from '../models/user_model.js';
import { asyncHandler } from '../utils/asynchandler.js';

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await User_Model.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  // Assign admin role if email matches
  const role = email === "cantonstore@gmail.com" ? "admin" : "user";
  const user = new User_Model({ name, email, password, role });
  await user.save();

  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'dev_jwt_secret',
    { expiresIn: '1d' }
  );

  res.status(201).json({
    token,
    user: { id: user._id, email: user.email, role: user.role }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User_Model.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  if (!(await user.matchpassword(password))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  // Include role and email in token for frontend checks
  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'dev_jwt_secret',
    { expiresIn: '1d' }
  );
  res.status(200).json({ token, user: { id: user._id, email: user.email, role: user.role } });
});
