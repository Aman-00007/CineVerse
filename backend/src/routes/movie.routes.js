const express = require('express');
const router = express.Router();
const {
  getMovies,
  getNowShowing,
  getUpcoming,
  getMovieById,
  searchMovies,
  createMovie,
  updateMovie,
  deleteMovie,
  aiSearchAndAdd,
  sync2026Movies,
} = require('../controllers/movieController');

const { optionalAuth } = require('../middleware/auth.middleware');

// Public read routes
router.get('/', getMovies);
router.get('/nowshowing', getNowShowing);
router.get('/upcoming', getUpcoming);
router.get('/search', searchMovies);
router.get('/:id', getMovieById);

// Movie Management Routes (Allows Admin / Authorized updates to persist directly to database)
router.post('/ai-search', optionalAuth, aiSearchAndAdd);
router.post('/sync-2026', optionalAuth, sync2026Movies);
router.post('/', optionalAuth, createMovie);
router.put('/:id', optionalAuth, updateMovie);
router.delete('/:id', optionalAuth, deleteMovie);

module.exports = router;
