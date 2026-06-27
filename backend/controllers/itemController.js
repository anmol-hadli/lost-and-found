import Item from '../models/Item.js';

// --- Matching helpers ---
const norm = (s = '') => String(s || '').toLowerCase().trim();
const tokenize = (s = '') => norm(s).split(/[^a-z0-9]+/i).filter(Boolean);
const jaccard = (aTokens, bTokens) => {
  const a = new Set(aTokens);
  const b = new Set(bTokens);
  const inter = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size || 1;
  return inter / union;
};
const daysDiff = (a, b) => {
  const MS = 24 * 60 * 60 * 1000;
  return Math.abs(new Date(a).setHours(0,0,0,0) - new Date(b).setHours(0,0,0,0)) / MS;
};

const computeMatchScore = (a, b) => {
  let score = 0;
  // name/description similarity
  const nameSim = jaccard(tokenize(a.name), tokenize(b.name));
  const descSim = jaccard(tokenize(a.description), tokenize(b.description));
  score += Math.max(nameSim, 0) * 5;
  score += Math.max(descSim, 0) * 2;

  // type exact match
  if (norm(a.type) && norm(a.type) === norm(b.type)) score += 2;

  // color partial/exact
  const colorA = norm(a.color), colorB = norm(b.color);
  if (colorA && colorB) {
    if (colorA === colorB) score += 2; else if (colorA.includes(colorB) || colorB.includes(colorA)) score += 1;
  }

  // location partial/exact
  const locA = norm(a.location), locB = norm(b.location);
  if (locA && locB) {
    if (locA === locB) score += 2; else if (locA.includes(locB) || locB.includes(locA)) score += 1;
  }

  // date proximity
  const dd = daysDiff(a.date, b.date);
  if (!isNaN(dd)) {
    if (dd <= 3) score += 2; else if (dd <= 7) score += 1;
  }
  return score;
};

const findMatches = async (item, limit = 5) => {
  const opposite = item.status === 'lost' ? 'found' : 'lost';
  const candidates = await Item.find({ status: opposite }).limit(200).lean();
  const withScores = candidates.map((c) => ({
    item: c,
    score: computeMatchScore(item, c),
  })).filter((x) => x.score > 0);
  withScores.sort((a, b) => b.score - a.score);
  return withScores.slice(0, limit);
};

export const createItem = async (req, res) => {
  try {
    const { name, type, color, location, date, description, status } = req.body;

    if (!name || !type || !color || !location || !date || !description || !status) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    let imageUrl = null;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const item = await Item.create({
      userId: req.userId,
      name,
      type,
      color,
      location,
      date: new Date(date),
      description,
      status,
      imageUrl,
    });

    // compute matches for the newly created item
    const matches = await findMatches(item);

    res.status(201).json({
      success: true,
      item,
      matches: matches.map(({ item: m, score }) => ({
        _id: m._id,
        name: m.name,
        type: m.type,
        color: m.color,
        location: m.location,
        date: m.date,
        description: m.description,
        status: m.status,
        imageUrl: m.imageUrl,
        userId: m.userId,
        matchScore: score,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getItems = async (req, res) => {
  try {
    const { q, type, location, status } = req.query;
    let filter = {};

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { color: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ];
    }

    if (type && type !== 'All Types') {
      filter.type = type;
    }

    if (location && location !== 'All Locations') {
      filter.location = location;
    }

    if (status && status !== 'All') {
      filter.status = status;
    } else {
      // by default exclude resolved from general listings
      filter.status = { $in: ['lost', 'found'] };
    }

    const items = await Item.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('userId', 'name email');

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({
      success: true,
      item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateItem = async (req, res) => {
  try {
    let item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user is the owner
    if (item.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this item' });
    }

    const { name, type, color, location, date, description, status, claimed } = req.body;

    if (name) item.name = name;
    if (type) item.type = type;
    if (color) item.color = color;
    if (location) item.location = location;
    if (date) item.date = new Date(date);
    if (description) item.description = description;
    if (status) item.status = status;
    if (typeof claimed !== 'undefined') {
      item.claimed = String(claimed) === 'true' || claimed === true;
      item.claimedAt = item.claimed ? new Date() : undefined;
    }

    if (req.file) {
      item.imageUrl = `/uploads/${req.file.filename}`;
    }

    item = await item.save();

    res.json({
      success: true,
      item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user is the owner
    if (item.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this item' });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Item deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ userId: req.userId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const matchForItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    const matches = await findMatches(item);
    res.json({
      success: true,
      count: matches.length,
      matches: matches.map(({ item: m, score }) => ({
        _id: m._id,
        name: m.name,
        type: m.type,
        color: m.color,
        location: m.location,
        date: m.date,
        description: m.description,
        status: m.status,
        imageUrl: m.imageUrl,
        userId: m.userId,
        matchScore: score,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
