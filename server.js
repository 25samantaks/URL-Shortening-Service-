const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
app.use(express.static('public'));

// What we save for each link. unique:true = database INDEX (fast search, no duplicates)
const Url = mongoose.model('Url', new mongoose.Schema(
  { url: String, shortCode: { type: String, unique: true }, accessCount: { type: Number, default: 0 } },
  { timestamps: true }
));

// Checks the link starts with http:// or https://
const valid = (u) => typeof u === 'string' && /^https?:\/\/\S+$/.test(u);

// The JSON we send back
const show = (d) => ({ id: String(d._id), url: d.url, shortCode: d.shortCode, createdAt: d.createdAt, updatedAt: d.updatedAt });

const notFound = (res) => res.status(404).json({ error: 'Not found' });

// CREATE
app.post('/shorten', async (req, res) => {
  const url = (req.body || {}).url;
  if (!valid(url)) return res.status(400).json({ error: 'Send a valid http/https url' });
  let code;
  do { code = Math.random().toString(36).slice(2, 8); } while (await Url.findOne({ shortCode: code }));
  res.status(201).json(show(await Url.create({ url, shortCode: code })));
});

// READ
app.get('/shorten/:code', async (req, res) => {
  const d = await Url.findOne({ shortCode: req.params.code });
  d ? res.json(show(d)) : notFound(res);
});

// UPDATE
app.put('/shorten/:code', async (req, res) => {
  const url = (req.body || {}).url;
  if (!valid(url)) return res.status(400).json({ error: 'Send a valid http/https url' });
  const d = await Url.findOne({ shortCode: req.params.code });
  if (!d) return notFound(res);
  d.url = url;
  await d.save();
  res.json(show(d));
});

// DELETE
app.delete('/shorten/:code', async (req, res) => {
  const r = await Url.deleteOne({ shortCode: req.params.code });
  r.deletedCount ? res.status(204).end() : notFound(res);
});

// STATS
app.get('/shorten/:code/stats', async (req, res) => {
  const d = await Url.findOne({ shortCode: req.params.code });
  d ? res.json({ ...show(d), accessCount: d.accessCount }) : notFound(res);
});

// REDIRECT (keep last): open /abc123 and go to the long link
app.get('/:code', async (req, res) => {
  const d = await Url.findOne({ shortCode: req.params.code });
  if (!d) return notFound(res);
  d.accessCount++;
  await d.save({ timestamps: false });
  res.redirect(302, d.url);
});

mongoose.connect('mongodb://127.0.0.1:27017/shortener')
  .then(() => app.listen(3000, () => console.log('Running on http://localhost:3000')))
  .catch((e) => console.log('MongoDB is not running:', e.message));
