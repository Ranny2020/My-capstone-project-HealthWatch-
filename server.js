const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'data', 'users.json');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

async function ensureDataFile() {
  try {
    await fs.access(dataFile);
  } catch (err) {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, '[]', 'utf8');
  }
}

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

async function readUsers() {
  await ensureDataFile();
  const contents = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(contents || '[]');
}

async function writeUsers(users) {
  await fs.writeFile(dataFile, JSON.stringify(users, null, 2), 'utf8');
}

app.post('/api/signup', async (req, res) => {
  const { fullName, email, password, confirmPassword, phone, organization, role, state, terms } = req.body;

  if (!fullName || !email || !password || !confirmPassword || !phone || !role || !state || !terms) {
    return res.status(400).json({ message: 'All required fields must be completed.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match.' });
  }

  const users = await readUsers();
  const normalizedEmail = email.toLowerCase().trim();

  if (users.some((user) => user.email === normalizedEmail)) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const newUser = {
    id: crypto.randomUUID(),
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    organization: (organization || '').trim(),
    role: role.trim(),
    state: state.trim(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  await writeUsers(users);

  res.status(201).json({ message: 'Account created successfully.' });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const users = await readUsers();
  const normalizedEmail = email.toLowerCase().trim();
  const user = users.find((item) => item.email === normalizedEmail);

  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  res.json({ message: 'Login successful.' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`HealthWatch backend running on port ${port}`);
});
