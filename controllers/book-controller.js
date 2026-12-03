const { BookModel, UserModel } = require("../models");
const IssuedBook = require("../dtos/book-dto");

// const getAllBooks = () => {

// }

// const getSingleBookbyId = () => {

// }

// module.exports = {
//     getAllBooks,
//     getSingleBookbyId
// }

// router.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     data: books,
//   });
// });

exports.getAllBooks = (req, res) => {
  const books = BookModel.find();

  if (books.length === 0) {
    return res.status.json({
      success: false,
      message: "No Books in the system",
    });
  }
  res.status(200).json({
    success: true,
    data: books,
  });
};

// router.get("/:id", (req, res) => {
//   const { id } = req.params;
//   const book = books.find((each) => each.id === id);

//   if (!book) {
//     return res.status(404).json({
//       success: false,
//       message: `Book Not Found for id: ${id}`,
//     });
//   }

//   res.status(200).json({
//     success: true,
//     data: book,
//   });
// });

exports.getSingleBookbyId = async (req, res) => {
  const { id } = req.params;
  const book = await BookModel.findById;

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found for id: ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: book,
  });
};

// router.get("/issued/for-users", (req, res) => {
//   // const issuedBooks = books.filter((each) => each.issued === true);

//   const userWithIssuedBooks = users.filter((each) => {
//     if (each.issuedBook) {
//       return each;
//     }
//   });

//   const issuedBooks = [];

//   userWithIssuedBooks.forEach((each) => {
//   const book = books.find((book) => book.id === each.issuedBook);

//   if(book){
//   book.issuedBy = each.name;
//   book.issuedDate = each.issuedDate;
//   book.returnDate = each.returnDate;

//   issuedBooks.push(book);
//   }
// });

//   if (!issuedBooks.length === 0) {
//     return res.status(404).json({
//       success: false,
//       message: "No Books issued yet",
//     });
//   }

//   res.status(200).json({
//     success: true,
//     data: issuedBooks,
//   });
// });

exports.getAllIssuedBooks = async (req, res) => {
  const users = await UserModel.find({
    issuedBook: { $exist: true },
  }).populate("issuedBook");

  const issuedBooks = users.map((each) => {
    return new IssuedBook(each);
  });

  if (!issuedBooks.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No Books issued yet",
    });
  }

  res.status(200).json({
    success: true,
    data: issuedBooks,
  });
};

exports.addNewBook = async (req, res) => {
  const { data } = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please proide the data to add a new book",
    });
  }

  await BookModel.create(data);
  // res.status(201).json({
  //     success: true,
  //     message: "Book added successfully",
  //     data: data
  // });

  const allBooks = await BookModel.find();
  res.status(201).json({
    success: true,
    message: "Book added successfully",
    data: allBooks,
  });
};

// router.put("/:id", (req, res) => {
//   const { id } = req.params;
//   const { data } = req.body;

//   // if(!data || Object.keys(data).length === 0){
//   //     return res.status(400).json({
//   //         success: false,
//   //         message: "Please provide data to update"
//   //     })
//   // }

//   // Check if the book exist
//   const book = books.find((each) => each.id === id);
//   if (!book) {
//     return res.status(404).json({
//       success: false,
//       message: `Book Not Found for id: ${id}`,
//     });
//   }

//   // Object.assign(book, data);
//   // with Spread Operator
//   const updatedBook = books.map((each) => {
//     if (each.id === id) {
//       return {
//         ...each,
//         ...data,
//       };
//     }
//     return each;
//   });

//   res.status(200).json({
//     success: true,
//     data: updatedBook,
//     message: "Book Updated Successfully",
//   });
// });

exports.updateBookById = async (req, res) => {
  const { id } = req.params;
  const { data } = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide data to update",
    });
  }

  const updatedBook = await BookModel.findByIdAndUpdate({ _id: id }, data, {
    new: true,
  });

  if (!updatedBook) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found for id: ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: updatedBook,
    message: "Book Updated Successfully",
  });
};

exports.deleteBookById = async (req, res) => {
  const { id } = req.params;

  const deleteBook = await BookModel.findById(id);
  if (!deleteBook) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found for id: ${id}`,
    });
  }
  await BookModel.findByIdAndDelete(id);
  res.status(200).json({
    success: true,
    message: "Book Deleted Successfully",
  });
};
