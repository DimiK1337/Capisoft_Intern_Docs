import { useAuth } from "../contexts/AuthContext";


const Users = () => {
  const { logout } = useAuth()
  return (
    <div>
      <h1>Users</h1>
      <button onClick={logout}>logout</button>
    </div>
  );
}

export default Users;