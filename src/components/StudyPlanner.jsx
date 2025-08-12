import React, { useEffect, useState } from "react";

const StudyPlanner = () => {
  const [task, setTask] = useState("");
	const [activities, setActivities] = useState(() => {
		const saved = localStorage.getItem("studyActivities");
		return saved ? JSON.parse(saved) : [];
	});
	const [editingId, setEditingId] = useState([]);
	const [editingText, setEditingText] = useState("");

	useEffect(() => {
		localStorage.setItem("studyActivities", JSON.stringify(activities));
	}, [activities]);

	const handleAdd = (e) => {
		e.preventDefault();
		if (task.trim() === "") return;

		const newActivity = {
			id: Date.now(),
			text: task,
			completed: false,
		};

		setActivities([...activities, newActivity]);
		setTask("");
	};

	const toggleCompleted = (id) => {
		const updated = activities.map((a) => 
			a.id === id ? { ...a, completed: !a.completed } : a
		);
		setActivities(updated);
	};

	const deleteActivity = (id) => {
		const updated = activities.filter((a) => a.id !== id);
		setActivities(updated);
	};

	const startEditing = (id, currenText) => {
		setEditingId(id);
		setEditingText(currenText);
	};
	
	const saveEdit = (id) => {
		const updated = activities.map((a) =>
		a.id === id ? { ...a, text: editingText } : a
	);
		setActivities(updated);
		setEditingId(null);
		setEditingText("");
	};

	return (
    <div className="w-full max-w-md">
      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input
          type="text"
          className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Escribe una actividad de estudio..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Agregar
        </button>
      </form>

      <ul>
        {activities.map((activity) => (
          <li
            key={activity.id}
            className="bg-white dark:bg-gray-800 p-3 rounded shadow mb-2 flex justify-between items-center"
          >
            {editingId === activity.id ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="flex-1 p-1 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white mr-2"
              />
            ) : (
              <span
                onClick={() => toggleCompleted(activity.id)}
                className={`flex-1 cursor-pointer ${
                  activity.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800 dark:text-white"
                }`}
              >
                {activity.text}
              </span>
            )}

            {editingId === activity.id ? (
              <button
                onClick={() => saveEdit(activity.id)}
                className="text-green-500 hover:text-green-700 text-sm ml-2 font-semibold"
              >
                Guardar
              </button>
            ) : (
              <button
                onClick={() => startEditing(activity.id, activity.text)}
                className="text-yellow-500 hover:text-yellow-700 text-sm ml-2 font-semibold"
              >
                Editar
              </button>
            )}

            <button
              onClick={() => deleteActivity(activity.id)}
              className="text-red-500 hover:text-red-700 text-sm ml-2 font-semibold"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudyPlanner;