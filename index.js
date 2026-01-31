const express = require("express");
const app = express();
const Todo = require("./db");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home Page
app.get("/", (req, res) => {
    res.render("home");
});

// Create Todo
app.post("/create", async(req, res) => {

    const { name, msg } = req.body;

    await Todo.create({
        name,
        msg

    });

    res.redirect("/show");
});

// Show All Todos
app.get("/show", async(req, res) => {

    const todos = await Todo.find();
    res.render("showuser", { todos });

});

app.get("/edit/:id", async(req, res) => {
    const todo = await Todo.findById(req.params.id);
    res.render("edit", { todo });
});

app.post("/update/:id", async(req, res) => {
    const { name, msg, date } = req.body;

    await Todo.findByIdAndUpdate(req.params.id, {
        name,
        msg,
        date
    });

    res.redirect("/show");
});

app.post("/delete/:id", async(req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.redirect("/show")
});


app.listen(8181, () => {
    console.log("Server Running on 8181");
});