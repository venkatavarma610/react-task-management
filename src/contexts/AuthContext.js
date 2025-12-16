import React, { createContext, useState } from 'react';


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null);


const login = (username, password) => {
if (username === 'admin' && password === 'admin123')
setUser({ id: 0, username, role: 'admin' });
else if (username === 'user1' && password === 'user123')
setUser({ id: 1, username, role: 'user' });
else alert('Invalid credentials');
};


const logout = () => setUser(null);


return (
<AuthContext.Provider value={{ user, login, logout }}>
{children}
</AuthContext.Provider>
);
};