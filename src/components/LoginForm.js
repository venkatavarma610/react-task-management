import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';


const LoginForm = () => {
const { login } = useContext(AuthContext);
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');


const submit = (e) => {
e.preventDefault();
login(username, password);
};


return (
<form onSubmit={submit} className="box">
<h2>Login</h2>
<input placeholder="Username" onChange={e => setUsername(e.target.value)} />
<input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
<button>Login</button>
</form>
);
};


export default LoginForm;