const express = require('express');
const {
  getAllBooks,
  getSingleBook,
  createBook,
  updateBook,
  deleteBook,} = require('../controllers/book-controller')

//create express router
const router = express.Router();

//Routes related to books only
router.get('/get', getAllBooks);
router.get('/get/:id', getSingleBook);
router.post('/post', createBook);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router;