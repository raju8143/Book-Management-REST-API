const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books = [
    {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
    },
    {
        id: 2,
        title: 'To Kill a Mockingbird', 
        author: 'Harper Lee',
    }
];

/*Get all books*/
app.get("/books",(req,res) => {
    res.json(books);
});

/*Add a new book*/

app.post("/books",(req,res)=>{
    const newBook = {
        id:books.length + 1,
        title: req.body.title,
        author: req.body.author
    }
    books.push(newBook);
    res.status(201).json(newBook);
});

/*Update a book*/

app.put("/books/:id",(req,res)=> {
    const id= parseInt(req.params.id);
    const book = books.find(book => book.id === id);
    if(!book){
        return res.status(404).json({
            message:"Book not found"
        });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;

    res.json(book);
});

/*Delete a book*/

app.delete("books/:id",(req,res) => {
    const id = parseInt(req.params.id);
    books = books.filter(book => book.id !== id);

    res.json({
        message: "Book deleted successfully"
    })
});

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});

