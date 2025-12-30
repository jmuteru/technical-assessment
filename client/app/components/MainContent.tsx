"use client"
import { useEffect, useState } from 'react';
import UserForm from './UserForm';
import UserList from './UserList';
import { fetchUsers, addUserApi, User } from '../lib/api';

export default function MainContent() {
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => setMessage('No users found'));
  }, []);

  const addUser = async (name: string, email: string) => {
    setMessage('');
    const newUser = await addUserApi(name, email);
    setUsers([...users, newUser]);
    setMessage('User added successfully');
  };

  return (
    <div className="max-w-md mx-auto p-8 font-sans">
      <h1 className="text-2xl font-bold mb-6 text-center text-black">User Management</h1>
      <UserForm onAdd={addUser} />
      {message && <div className="mb-4 text-red-700 font-medium ">{message}</div>}
      <h2 className="font-semibold mb-2 text-xl text-black">Users</h2>
      <UserList users={users} />
    </div>
  );
}
