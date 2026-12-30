const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const Todo = require("./models/Todo");

const app = express();

app.use(cors());

app.use(express.json());

// Connect to MongoDB 

mongoose.connect("mongodb://127.0.0.1:27017/todo-app")

    .then(() => {

        console.log("MongoDB connected");

    })

    .catch((error) => {

        console.log("MongoDB connection error:", error);

    });

app.get("/api/todos", async (req, res) => {

    try {

        const todos = await Todo.find();

        res.json(todos);

    } catch (error) {

        res.status(500).json({

            message: "Error fetching todos"

        });

    }

});

app.post("/api/todos", async (req, res) => {

    try {

        const newTodo = new Todo({

            task: req.body.task

        });

        const savedTodo = await newTodo.save();

        res.json(savedTodo);

    } catch (error) {

        res.status(500).json({

            message: "Error adding todo"

        });

    }

});

// PUT update todo 

app.put("/api/todos/:id", async (req, res) => {

    try {

        const todo = await Todo.findByIdAndUpdate(

            req.params.id,

            {

                task: req.body.task,

                completed: req.body.completed

            },

            { new: true }

        );

        res.json(todo);

    } catch (error) {

        res.status(500).json({

            message: "Error updating todo"

        });

    }

});

app.delete("/api/todos/:id", async (req, res) => {

    try {

        await Todo.findByIdAndDelete(req.params.id);

        res.json({

            message: "Todo deleted"

        });

    } catch (error) {

        res.status(500).json({

            message: "Error deleting todo"

        });

    }

});

app.listen(5000, () => {

    console.log("Server running on port 5000");

});
