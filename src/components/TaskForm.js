import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { getTasks, saveTasks, getUsers } from '../utils/storage';


const TaskForm = () => {
const [title, setTitle] = useState('');
const [assignee, setAssignee] = useState(1);


const addTask = () => {
if (!title) return alert('Enter task title');


const tasks = getTasks();
const task = { id: uuid(), title, assigneeId: Number(assignee), status: 'Pending' };
saveTasks([...tasks, task]);
setTitle('');
};


return (
<div className="box">
<h3>Create Task</h3>
<input value={title} onChange={e => setTitle(e.target.value)} />
<select onChange={e => setAssignee(e.target.value)}>
{getUsers().map(u => <option key={u.id} value={u.id}>{u.username}</option>)}
</select>
<button onClick={addTask}>Add</button>
</div>
);
};


export default TaskForm;