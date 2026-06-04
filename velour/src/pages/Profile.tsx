import { useAuthStore } from "../store/authStore";

export default function Profile() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return (
      <div className="p-4">
        <h2>No user logged in</h2>
        <p>Please login first</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1>Welcome {user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}