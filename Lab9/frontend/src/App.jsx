import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
    const [title, setTitle] = useState("");
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [filter, setFilter] = useState("all");
    const [originalTitle, setOriginalTitle] = useState("");
    const [isEditingTitle, setIsEditingTitle] = useState(false);

    // Fetch todos when page loads
    useEffect(() => {
        fetch("http://localhost:5000/api/todos")
            .then((response) => response.json())
            .then((data) => {
                setTodos(data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);


    // Add todo
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newTodo.trim() === "") {
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/todos",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        task: newTodo.trim()
                    })
                }
            );

            const data = await response.json();

            setTodos((currentTodos) => [
                ...currentTodos,
                data
            ]);

            setNewTodo("");

        } catch (error) {
            console.log(error);
        }
    };


    // Update todo
    const updateTodo = async (todo) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/todos/${todo._id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        task: todo.task,
                        completed: todo.completed
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update todo");
            }

            const updatedTodo = await response.json();

            setTodos((currentTodos) =>
                currentTodos.map((item) =>
                    item._id === updatedTodo._id
                        ? updatedTodo
                        : item
                )
            );

        } catch (error) {
            console.log("Update error:", error);
        }
    };


    // Delete todo
    const deleteTodo = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/todos/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete todo");
            }

            setTodos((currentTodos) =>
                currentTodos.filter(
                    (todo) => todo._id !== id
                )
            );

        } catch (error) {
            console.log("Delete error:", error);
        }
    };


    // Task counts
    const openTasks = todos.filter(
        (todo) => !todo.completed
    ).length;

    const completedTasks = todos.filter(
        (todo) => todo.completed
    ).length;


    // Filter tasks
    const filteredTodos = todos.filter((todo) => {
        if (filter === "open") {
            return !todo.completed;
        }

        if (filter === "completed") {
            return todo.completed;
        }

        return true;
    });

 
    return (
        <main className="page">

            <div className="todo-container">

                {/* Header */}
                <header className="header">

                    {isEditingTitle ? (

                        <div className="title-edit">

                            <input
                                className="title-input"
                                type="text"
                                placeholder="To do"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.target.value)
                                }
                                autoFocus
                                onKeyDown={(e) => {

                                    if (e.key === "Enter") {
                                        setIsEditingTitle(false);
                                    }

                                    if (e.key === "Escape") {
                                        setTitle(originalTitle);
                                        setIsEditingTitle(false);
                                    }

                                }}
                            />

                            <small className="title-hint">
                                Press Enter to save · Esc to cancel
                            </small>

                        </div>

                    ) : (

                        <div className="title-display">

                            <h1>
                                {title.trim() === ""
                                    ? "To do"
                                    : title}
                            </h1>

                            <button
                                className="title-edit-button"
                                onClick={() => {
                                    setOriginalTitle(title);
                                    setIsEditingTitle(true);
                                }}
                                aria-label="Edit title"
                            >
                                ✎
                            </button>

                        </div>

                    )}

                </header>


                {/* Add task */}
                <TaskForm
                    newTodo={newTodo}
                    setNewTodo={setNewTodo}
                    handleSubmit={handleSubmit}
                />


                {/* Filters */}
                <div className="filters">

                    <button
                        className={
                            filter === "all"
                                ? "active"
                                : ""
                        }
                        onClick={() => setFilter("all")}
                    >
                        All ({todos.length})
                    </button>

                    <button
                        className={
                            filter === "open"
                                ? "active"
                                : ""
                        }
                        onClick={() => setFilter("open")}
                    >
                        Open ({openTasks})
                    </button>

                    <button
                        className={
                            filter === "completed"
                                ? "active"
                                : ""
                        }
                        onClick={() => setFilter("completed")}
                    >
                        Completed ({completedTasks})
                    </button>

                </div>


                {/* Tasks heading */}
                <div className="tasks-heading">
                    <span>Tasks</span>
                    <span className="task-count">
                        {filteredTodos.length}
                    </span>
                </div>


                {/* Task list */}
                <TaskList
                    todos={filteredTodos}
                    updateTodo={updateTodo}
                    deleteTodo={deleteTodo}
                />


                {/* Statistics */}
                <div className="statistics">

                    <span>
                        <strong>{openTasks}</strong> open
                    </span>

                    <span>
                        <strong>{completedTasks}</strong> completed
                    </span>

                </div>

            </div>

        </main>
    );
}

export default App;