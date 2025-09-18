const { Booking, Agency, Travel } = require('../models/booking');  // Adjust imports as needed

exports.bookTraveller = async (req, res) => {
  try {
    const { agencyId, travelId, seats } = req.body;
    const userId = req.user.id;

    // Validate agency and travel
    const agency = await Agency.findByPk(agencyId);
    if (!agency) return res.status(404).json({ error: 'Agency not found' });
    const travel = await Travel.findOne({ where: { id: travelId, agencyId } });
    if (!travel) return res.status(404).json({ error: 'Travel package not found' });
    if (travel.seats < seats) return res.status(400).json({ error: 'Not enough seats available' });

    const booking = await Booking.create({ userId, agencyId, travelId, seats });

    // Update seats
    travel.seats -= seats;
    await travel.save();

    res.status(201).json({ message: 'Booking successful' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.getAll = async (req, res) => {
  const bookings = await Booking.findAll({ include: [User, Agency, Travel] });
  res.json(bookings);
};