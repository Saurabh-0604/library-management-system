require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const app = express();
// const {users} = require("./data/users.json")
const dotenv = require("dotenv")

// Import the database connection
const DbConnection = require("./databaseConnection")

// Importing the roots
const usersRouter = require("./routes/users") 
const booksRouter = require("./routes/books")

dotenv.config()

DbConnection();

const PORT = 2026;

app.use(express.json());

app.get("/",(req, res)=>{
    res.status(200).json({
        message:"Home Page :-)"
    })
})

app.use("/users", usersRouter)
app.use("/books", booksRouter)




// app.all("*",(req, res)=>{
//     res.status(404).json({
//         message: "Not Built Yet"
//     })
// })

app.listen(PORT,()=>{
    console.log(`Server is up and running on http://localhost:${PORT}`)
})