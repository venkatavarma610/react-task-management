import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getTasks, saveTasks } from '../utils/storage';
import TaskItem from './TaskItem';


const TaskList = () => {
const { user } = useContext(AuthContext);
const [tasks, setTasks] = useState([]);


useEffect(() => setTasks(getTasks()), []);


const complete = (id) => {
const updated = tasks.map(t => t.id === id ? { ...t, status: 'Completed' } : t);
saveTasks(updated);
setTasks(updated);
};


return (
<div className="box">
<h3>Tasks</h3>
{tasks.filter(t => user.role === 'admin' || t.assigneeId === user.id)
.map(t => (
<div key={t.id}>
{user.role === 'admin' ? <TaskItem task={t} /> : t.title}
{user.role === 'user' && t.status !== 'Completed' && (
<button onClick={() => complete(t.id)}>Complete</button>
)}
</div>
))}
</div>
);
};


export default TaskList;