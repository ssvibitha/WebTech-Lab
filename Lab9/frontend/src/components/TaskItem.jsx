import { useState } from "react";

function TaskItem({
    todo,
    updateTodo,
    deleteTodo
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTask, setEditedTask] = useState(
        todo.task
    );


    const handleSave = async () => {
        const trimmedTask = editedTask.trim();

        if (trimmedTask === "") {
            return;
        }

        await updateTodo({
            ...todo,
            task: trimmedTask
        });

        setIsEditing(false);
    };


    const handleCancel = () => {
        setEditedTask(todo.task);
        setIsEditing(false);
    };


    const handleCheckbox = () => {
        updateTodo({
            ...todo,
            completed: !todo.completed
        });
    };


    return (
        <li className="task-item">

            <div className="task-left">

                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={handleCheckbox}
                />

                {isEditing ? (
                    <input
                        className="edit-input"
                        type="text"
                        value={editedTask}
                        onChange={(e) =>
                            setEditedTask(e.target.value)
                        }
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSave();
                            }

                            if (e.key === "Escape") {
                                handleCancel();
                            }
                        }}
                        autoFocus
                    />
                ) : (
                    <span
                        className={
                            todo.completed
                                ? "completed-task"
                                : ""
                        }
                    >
                        {todo.task}
                    </span>
                )}

            </div>


            <div className="task-actions">

                {isEditing ? (
                    <>
                        <button
                            className="save-button"
                            onClick={handleSave}
                        >
                            Save
                        </button>

                        <button
                            className="cancel-button"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            className="edit-button"
                            onClick={() => {
                                setEditedTask(todo.task);
                                setIsEditing(true);
                            }}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-button"
                            onClick={() =>
                                deleteTodo(todo._id)
                            }
                        >
                            Delete
                        </button>
                    </>
                )}

            </div>

        </li>
    );
}

export default TaskItem;