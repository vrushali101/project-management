import NewTask from "./NewTask.jsx";

export default function Tasks(){
    return(
        <section>
        <h2 className="font-bold text-stone-700 mb-4 text-2xl">Task</h2>
        <NewTask/>
        <p className="mt-2 my-4 text-stone-400">This project does not have any task.</p>
        <ul>

        </ul>
        </section>
    );
}