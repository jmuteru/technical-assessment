import React from 'react';

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UserList({ users }: { users: User[] }) {
  if (!users.length) return <div className="text-gray-500">No users yet.</div>;
  return (
    <ul className="space-y-2">
      {users.map(u => (
        <li key={u.id} className="p-2 border rounded bg-gray-50">
          <span className="font-medium text-black capitalize">{u.name}</span> <span className="text-black">&#40;{u.email}&#41;</span>
        </li>
      ))}
    </ul>
  );
}

