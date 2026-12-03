const express = require("express");
const { books } = require("../data/books.json");
const { users } = require("../data/users.json");

// const UserModel = require("../models/user.model"); 
// const BookModel = require("../models/book.model");
const { UserModel, BookModel } = require("../models/index");
const { getAllBooks, getSingleBookbyId, getAllIssuedBooks, addNewBook, updateBookById, deleteBookById} = require("../controllers/book-controller");

const router = express.Router();

/**
 * Route: /books
 * Method: GET
 * Description:  Get all the list of books in the system
 * Access: Public
 * Parameter: None
 */
// router.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     data: books,
//   });
// });

router.get("/", getAllBooks);


/**
 * Route: /books/:id
 * Method: GET
 * Description:  Get a book by its ID
 * Access: Public
 * Parameter: id
 */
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
router.get("/:id", getSingleBookbyId);

/**
 * Route: /books
 * Method: POST
 * Description: Create/Register a new book
 * Access: Public
 * Parameter: None
 */
// router.post("/", (req, res) => {
//   // req.body should have following data
//   // id, title, author, genre, publishedDate
//   const { id, name, author, genre, publisher } = req.body;

//   // Check if all the required fields are provided
//   if (!id || !name || !author || !genre || !publisher) {
//     return res.status(400).json({
//       success: false,
//       message: "Please provide all the required feilds",
//     });
//   }

//   // Check if the book with the same id already exists
//   const book = books.find((each) => each.id === id);
//   if (book) {
//     return res.status(400).json({
//       success: false,
//       message: `Book Already Exists with id: ${id}`,
//     });
//   }

//   // push new book it to the books array
//   books.push({ id, name, author, genre, publisher });

//   res.status(201).json({
//     success: true,
//     message: "Books added Successfully",
//     data: { id, name, author, genre, publisher },
//   });
// });

router.post("/", addNewBook);

/**
 * Route: /books/:id
 * Method: PUT
 * Description:  Updating a book by its ID
 * Access: Public
 * Parameter: id
 */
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

router.put("/:id",updateBookById)

/**
 * Route: /books/:id
 * Method: DELETE
 * Description: Deleting a book by its ID
 * Access: Public
 * Parameter: id
 */

// router.delete("/:id", (req, res) => {
//   const { id } = req.params;

//   // Check if the book exist
//   const book = books.find((each) => each.id === id);
//   if (!book) {
//     return res.status(404).json({
//       success: false,
//       message: `Book Not Found for id: ${id}`,
//     });
//   }

//   // If the book exist, then filter out the book from the books array
//   //1st approach
//   const updatedBooks = books.filter((each) => each.id !== id);

//   //2nd approach (using indexOF and splice that particular book)
//   // const index = books.indexOf(book);
//   // books.splice(index, 1);

//   res.status(200).json({
//     success: true,
//     data: updatedBooks,
//     message: "Book Deleted Successfully",
//   });
// });

router.delete("/:id", deleteBookById);

/**
 * Route: /books/issued/for-users
 * Method: GET
 * Description:  Get all the list of issued books in the system
 * Access: Public
 * Parameter: None
 */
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

router.get("/issued/for-users", getAllIssuedBooks);

module.exports = router;
