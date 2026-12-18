"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        setLoading(false);
        return;
      }

      const data = await response.json();
      setUsers(data);
      setLoading(false);
    };

    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900 px-4 py-12">
      <div className="mx-auto w-full max-w-3xl rounded-xl bg-zinc-800 p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">Usuários</h1>

        {loading ? (
          <p className="mt-6 text-sm text-zinc-400">Carregando...</p>
        ) : (
          <ul className="mt-6 divide-y divide-zinc-700">
            {users.map((user) => (
              <li
                key={user.id}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-sm text-zinc-400">{user.email}</p>
                </div>
                <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs text-zinc-300">
                  {user.role}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}