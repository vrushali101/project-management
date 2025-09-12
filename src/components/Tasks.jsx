import NewTask from "./NewTask.jsx";

export default function Tasks({ tasks, onAdd, onDelete }) {
  return (
    <section>
      <h2 className="font-bold text-stone-700 mb-4 text-2xl">Task</h2>
      <NewTask onAdd={onAdd} />
      {tasks.length === 0 && (
        <p className="mt-2 my-4 text-stone-400">
          This project does not have any task.
        </p>
      )}
      {tasks.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {tasks.map((task) => (
            <li id={task.id} className="flex justify-between my-2">
              <span>{task.text}</span>
              <button className="text-stone-700 hover:text-red-500 hover:bg-red-200 rounded-sm px-2 py-1">Clear</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
