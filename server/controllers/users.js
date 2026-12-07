import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Pet from '../models/Pet.js';

function profile({ id, name, email, role }) {
  return { id, name, email, role };
}

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Enter a name, a valid email, and a password between 8 and 72 bytes.' });
  }
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json(profile(user));
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string' || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Enter your email and password.' });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Email or password is incorrect.' });
  }
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '2h' });
  res.json({ token, user: profile(user) });
}

export function me(req, res) {
  res.json(profile(req.user));
}

export async function directory(_req, res) {
  const users = await User.find().select('name role').sort({ name: 1 });
  res.json(users.map(({ id, name, role }) => ({ id, name, role })));
}

export async function updateProfile(req, res) {
  const { name, email } = req.body ?? {};
  if (typeof name !== 'string' || typeof email !== 'string') {
    return res.status(400).json({ message: 'Enter a name and an email address.' });
  }
  req.user.name = name;
  req.user.email = email;
  await req.user.save();
  res.json(profile(req.user));
}

export async function deleteProfile(req, res) {
  if (await Pet.exists({ owner: req.user.id })) {
    return res.status(409).json({ message: 'Remove your pet listings before deleting your account.' });
  }
  await req.user.deleteOne();
  res.sendStatus(204);
}
