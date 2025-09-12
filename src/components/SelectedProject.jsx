import Tasks from "./Tasks.jsx";

export default function SelectedProject({project,onDelete,onAddTask,onDeleteTask,tasks}){
    const formatedDate=new Date(project.dueDate).toLocaleDateString("en-US",{
        year:"numeric",
        month:"short",
        day:"numeric"
    })
    return(
        <div className="w-[35rem] mt-16">
            <header className="pb-4 mb-4 border-b border-stone-300">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-3xl font-bold mb-2 text-stone-600">{project.title}</h1>
                    <button onClick={onDelete} className="text-stone-600 bg-stone-300 px-2 py-2 justify-between rounded-sm hover:text-stone-950 ">DELETE</button>
                </div>
                <p className="mb-4 text-stone-700">{formatedDate}</p>
                <p className="text-stone-600 whitespace-pre-wrap">{project.description}</p>
            </header>
            <Tasks onAdd={onAddTask} onDelete={onDeleteTask} tasks={tasks}/>
        </div>
    )
}