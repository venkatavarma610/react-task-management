// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useContext } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { AuthContext } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import UserCard from './components/UserCard';
import { getUsers } from './utils/storage';


function App() {
const { user, logout } = useContext(AuthContext);


if (!user) return <LoginForm />;


return (
<DndProvider backend={HTML5Backend}>
<div className="container">
<h2>Welcome {user.username} ({user.role})</h2>
<button onClick={logout}>Logout</button>


{user.role === 'admin' && (
<>
<TaskForm />
<h3>Assign Tasks (Drag task → Drop on user)</h3>
{getUsers().map(u => (
<UserCard key={u.id} user={u} />
))}
</>
)}


<TaskList />
</div>
</DndProvider>
);
}


export default App;