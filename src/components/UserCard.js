import { useDrop } from 'react-dnd';
import { getTasks, saveTasks } from '../utils/storage';


const UserCard = ({ user }) => {
const [, drop] = useDrop(() => ({
accept: 'TASK',
drop: (item) => {
const tasks = getTasks().map(t =>
t.id === item.id ? { ...t, assigneeId: user.id } : t
);
saveTasks(tasks);
window.location.reload();
},
}));


return (
<div ref={drop} className="box">
Drop Here → {user.username}
</div>
);
};


export default UserCard;