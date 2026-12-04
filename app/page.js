"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const addUser = () => {
    if (!name || !email) {
      alert("Please enter name and email");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
    };

    setUsers([...users, newUser]);

    setName("");
    setEmail("");
  };
  const deleteUser = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);

    setUsers(updatedUsers);
  };
  const editUser = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };
  const updateUser = () => {
    const updatedUsers = users.map((user) =>
      user.id === editId ? { ...user, name: name, email: email } : user,
    );

    setUsers(updatedUsers);

    setName("");
    setEmail("");
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        User Management System
      </h1>

      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Add New User</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 mb-4 rounded"
        />

        <button
          onClick={editId ? updateUser : addUser}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          {editId ? "Update User" : "Add User"}
        </button>
      </div>

      {/* Display Users */}

      <div className="max-w-xl mx-auto mt-8">
        <h2 className="text-xl font-bold mb-4">User List</h2>

        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-4 mb-3 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-bold">{user.name}</h3>
              <p>{user.email}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => editUser(user)}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(user.id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>