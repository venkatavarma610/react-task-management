export const getUsers = () => {
const users = JSON.parse(localStorage.getItem('users'));
if (!users) {
const defaults = [{ id: 1, username: 'user1' }];
localStorage.setItem('users', JSON.stringify(defaults));
return defaults;
}
return users;
};


export const getTasks = () => {
return JSON.parse(localStorage.getItem('tasks')) || [];
};


export const saveTasks = (tasks) => {
localStorage.setItem('tasks', JSON.stringify(tasks));
};