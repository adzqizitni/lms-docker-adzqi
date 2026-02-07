const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Ini untuk menyambung ke database
mongoose.connect('mongodb://mongodb:27017/lms')
  .then(() => console.log('Database Terhubung'))
  .catch(err => console.error('Gagal Koneksi:', err));

// Struktur data materi
const Materi = mongoose.model('Materi', { judul: String });

// Pintu keluar data (ambil data)
app.get('/materi', async (req, res) => {
  const data = await Materi.find();
  res.json(data);
});

// Pintu masuk data (simpan data)
app.post('/materi', async (req, res) => {
  const baru = new Materi(req.body);
  await baru.save();
  res.json(baru);
});

app.listen(5000, () => console.log('Server Jalan di Port 5000'));