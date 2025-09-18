const { Agency, Travel } = require('../models/agency');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

exports.register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });
    const existingAgency = await Agency.findOne({ where: { email } });
    if (existingAgency) return res.status(400).json({ error: 'Email already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const agency = await Agency.create({ name, email, password: hashed, address });
    res.status(201).json({ message: 'Successfully registered' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const agency = await Agency.findOne({ where: { email } });
    if (!agency) return res.status(401).json({ error: 'Invalid login details' });
    const ok = await bcrypt.compare(password, agency.password);
    if (!ok) return res.status(401).json({ error: 'Invalid login details' });
    const token = jwt.sign({ id: agency.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.updateTravels = async (req, res) => {
  try {
    const agencyId = req.user.id;
    const { travels } = req.body;
    const agency = await Agency.findByPk(agencyId);
    if (!agency) return res.status(404).json({ error: 'Agency not found' });
    await Travel.destroy({ where: { agencyId } }); // Clear old travels
    for (const t of travels) {
      await Travel.create({ ...t, agencyId, id: uuidv4() });
    }
    res.json({ message: 'Travels updated' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.getAll = async (req, res) => {
  const agencies = await Agency.findAll({ include: [Travel] });
  res.json(agencies);
};