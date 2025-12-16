import React from 'react';
import { getUsers } from '../utils/storage';


const UserList = () => (
<div className="box">
<h3>Users</h3>
{getUsers().map(user => (
<div key={user.id}>{user.username}</div>
))}
</div>
);


export default UserList;