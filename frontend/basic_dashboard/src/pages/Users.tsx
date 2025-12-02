
interface UsersProps {
  onLogout: () => void
}

const Users = ({ onLogout }: UsersProps) => {
  return (
    <div>
      <h1>Users</h1>
      <button onClick={onLogout}>logout</button>
    </div>
  );
}

export default Users;