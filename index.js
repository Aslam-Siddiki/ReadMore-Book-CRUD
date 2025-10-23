const express = require('express');
const app = express();
const port = 3000;
const path = require("path")
const { v4: uuidv4 } = require("uuid");
uuidv4();
let methodOverride = require("method-override");


app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));


app.set("views engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let books = [
    {
        id: uuidv4(),
        title: "RICH DAD AND POOR DAD",
        author: "ROBERT T KIYOSAKI"
    },
    {
        id: uuidv4(),
        title: "THE RICHEST MAN IN BABYLON",
        author: "HECTOR GARCIA AND FRANCESC MIRALLES"
    },
    {
        id: uuidv4(),
        title: "THE PSYCHOLOGY OF MONEY",
        author: "JAMES CLEAR"
    },
    {
        id: uuidv4(),
        title: "THINK $ GROW RICH",
        author: "NAPOLEON HILL"
    }
]

app.get("/", (req, res) => {
    res.render("index.ejs", { books });
})

app.get("/books/new", (req, res) => {
    res.render("new.ejs")
})

app.get("/books/:id", (req, res) => {
    let { id } = req.params;
    let book = books.find((b) => id === b.id);
    if(book){
        res.render("show.ejs", {book})
    }
    else {
        res.render("error.ejs");
    }
})

app.get("/books/:id/edit",(req, res) => {
    let { id } = req.params;
    let book = books.find((b) => id === b.id);
    if(book){
        res.render("edit.ejs", {book});
    }
    else {
        res.render("error.ejs");
    }
    
});

app.patch("/books/:id/edit", (req, res) => {
    let { id } = req.params;
    let {title , author } = req.body;
    let book = books.find((b) => id === b.id);
    if(book){
        book.title = title;
        book.author = author;
        res.redirect("/")
    }
    else {
        res.render("error.ejs");
    }
    
})

app.post("/books", (req, res) => {
    let { title, author} = req.body;
    let id = uuidv4();
    books.push({id, title, author});
    res.redirect("/");
});



app.delete("/books/:id", (req, res) => {
    let { id }= req.params;
    books = books.filter((b) => id  != b.id);
    res.redirect("/");

})



app.listen(port,(req, res)=>{
   console.log(`App is listening on port ${port}`);
});


