export type User = {
  id: number;
  name: string;
  email: string;
};

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}` || "http://localhost:4000/v1");
  if (!res.ok) throw new Error('Failed to fetch users.');
  return res.json();
}

export async function addUserApi(name: string, email: string): Promise<User> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/add-user ` ||"http://localhost:4000/v1/add-user", {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email }),
  });
  if (!res.ok) {
    const { error } = await res.json();
    throw new Error(error || 'Failed to add user.');
  }
  return res.json();
}

