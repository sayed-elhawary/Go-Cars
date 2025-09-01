// backend/routes/cars.js
const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/images'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/', auth, upload.array('images', 10), async (req, res) => { // Allow up to 10 images
  const { name, description, priceOneWay, priceRoundTrip } = req.body;
  const images = req.files ? req.files.map(file => `/images/${file.filename}`) : [];
  try {
    const car = new Car({ name, description, priceOneWay, priceRoundTrip, images });
    await car.save();
    res.json(car);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.put('/:id', auth, upload.array('images', 10), async (req, res) => {
  const { name, description, priceOneWay, priceRoundTrip } = req.body;
  const newImages = req.files ? req.files.map(file => `/images/${file.filename}`) : [];
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ msg: 'Car not found' });
    car.name = name || car.name;
    car.description = description || car.description;
    car.priceOneWay = priceOneWay || car.priceOneWay;
    car.priceRoundTrip = priceRoundTrip || car.priceRoundTrip;
    if (newImages.length > 0) {
      car.images = [...car.images, ...newImages]; // Append new images to existing ones
    }
    await car.save();
    res.json(car);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Car deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
