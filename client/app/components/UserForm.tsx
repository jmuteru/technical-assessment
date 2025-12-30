"use client"
import React, { useState, FormEvent } from 'react';

interface UserFormProps {
  onAdd: (name: string, email: string) => Promise<void>;
}

export default function UserForm({ onAdd }: UserFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email) {
      setError('Both name and email are required.');
      return;
    }
    try {
      await onAdd(name, email);
      setName('');
      setEmail('');
    } catch (e: any) {
      setError(e.message || 'Error adding user.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3">
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
        className="border px-3 py-2 rounded text-black "
      />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        type="email"
        className="border px-3 py-2 rounded text-black"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded mt-2 hover:bg-blue-700 transition-colors">
        Add User
      </button>
      {error && <div className="mb-2 text-red-600">{error}</div>}
    </form>
  );
}

