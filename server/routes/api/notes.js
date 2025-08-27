const express = require('express');
const router = express.Router();

// In-memory storage for notes
let notes = [];
let nextId = 1;

// @route   POST /api/notes
// @desc    Create a new note
router.post('/', (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const note = {
    id: nextId++,
    title,
    content,
    createdAt: new Date().toISOString()
  };

  notes.push(note);
  console.log(`Created note: ${note.title}`);
  res.status(201).json(note);
});

// @route   GET /api/notes
// @desc    Get all notes
router.get('/', (req, res) => {
  console.log(`Retrieved ${notes.length} notes`);
  res.json(notes);
});

// @route   GET /api/notes/:id
// @desc    Get note by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const note = notes.find(n => n.id === id);
  
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  console.log(`Retrieved note: ${note.title}`);
  res.json(note);
});

// @route   PUT /api/notes/:id
// @desc    Update note
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;
  
  const noteIndex = notes.findIndex(n => n.id === id);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title,
    content,
    updatedAt: new Date().toISOString()
  };

  console.log(`Updated note: ${notes[noteIndex].title}`);
  res.json(notes[noteIndex]);
});

// @route   DELETE /api/notes/:id
// @desc    Delete note
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex(n => n.id === id);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const deletedNote = notes.splice(noteIndex, 1)[0];
  console.log(`Deleted note: ${deletedNote.title}`);
  res.json({ message: 'Note deleted successfully' });
});

module.exports = router;