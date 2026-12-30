function TaskForm({ newTodo, setNewTodo, handleSubmit }) {
    return (
        <form
            onSubmit={handleSubmit}
            className="task-form"
        >
            <input
                type="text"
                placeholder="Enter task"
                value={newTodo}
                onChange={(e) =>
                    setNewTodo(e.target.value)
                }
            />
            <button type="submit">
                Add
            </button>
        </form>
    );
}
export default TaskForm;