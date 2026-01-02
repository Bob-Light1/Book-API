const Book = require('../models/book');

const getAllBooks = async(req, res)=>{
  try {
    const allBooks = await Book.find({});

    if(allBooks?.length > 0){
      res.status(200).json({
        success: true,
        message: 'List of books fetched successfully',
        data: allBooks
      });
    }else{
      res.status(404).json({
        success: false,
        message: 'No books found in database',
    })
   }
  }catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something whent wrong ! Please try again.',
    })
  }
};

const getSingleBook = async(req, res)=>{
  try {
    const currentBookId = req.params.id;
    const bookFound = await Book.findById(currentBookId);

    if(!bookFound){
      return res.status(404).json({
        success: false,
        message: `Book with ID ${currentBookId} is not found! Please try another ID.`
      });
    };

    res.status(200).json({
      success: true,
      data: bookFound,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something whent wrong ! Please try again.',
    })
  }
};

const createBook = async(req, res)=>{
  try{
    const bookFormData = req.body;
    const newBook = await Book.create(bookFormData);

    if(bookFormData){
      res.status(201).json({
        sucess: true,
        message:'Book added successfully',
        data: newBook
      })
    };
  }catch(error){
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something whent wrong ! Please try again.',
    });
  };
};

const updateBook = async(req, res)=>{
  try {
    const currentBookId = req.params.id;
    const bookFormData = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      currentBookId,
      bookFormData,
      {
        new:true,
      }
    );

    if(!updatedBook){
      return res.status(404).json({
        success: false,
        message: `We could not find ID ${req.params.id} ! Please try another ID.`
      });
    };

    res.status(200).json({
      success: true,
      message: `Book updated successfully !`,
      Deleted_Book : updatedBook,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something whent wrong ! Please try again.',
    });
  };
};

const deleteBook = async(req, res)=>{
  try {
    const currentBookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(currentBookId);

    if(!deletedBook){
      return res.status(404).json({
        success: false,
        message: `We could not find ID ${req.params.id} ! Please try another ID.`
      });
    };

    res.status(200).json({
      success: true,
      message: `Book deleted successfully !`,
      Deleted_Book : deletedBook
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something whent wrong ! Please try again.',
    })
  }
};

module.exports = {
  getAllBooks,
  getSingleBook,
  createBook,
  updateBook,
  deleteBook,
};