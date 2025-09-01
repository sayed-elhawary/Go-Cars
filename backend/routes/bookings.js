const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

router.post('/', async (req, res) => {
  const { carId, name, phone, address, hotelName, roomNumber, bookingDate } = req.body;
  try {
    const booking = new Booking({ carId, name, phone, address, hotelName, roomNumber, bookingDate });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find().populate('carId', 'name');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  const { name, phone, address, hotelName, roomNumber, bookingDate } = req.body;
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ msg: 'Booking not found' });
    }
    booking.name = name || booking.name;
    booking.phone = phone || booking.phone;
    booking.address = address || booking.address;
    booking.hotelName = hotelName || booking.hotelName;
    booking.roomNumber = roomNumber || booking.roomNumber;
    booking.bookingDate = bookingDate || booking.bookingDate;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ msg: 'Booking not found' });
    }
    await booking.deleteOne();
    res.json({ msg: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
