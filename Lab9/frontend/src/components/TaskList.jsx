import TaskItem from "./TaskItem";

function TaskList({
    todos,
    updateTodo,
    deleteTodo
}) {
    if (todos.length === 0) {
        return (
            <p className="no-tasks">
                No tasks found.
            </p>
        );
    }

    return (
        <ul className="task-list">

            {todos.map((todo) => (
                <TaskItem
                    key={todo._id}
                    todo={todo}
                    updateTodo={updateTodo}
                    deleteTodo={deleteTodo}
                />
            ))}

        </ul>
    );
}

export default TaskList;