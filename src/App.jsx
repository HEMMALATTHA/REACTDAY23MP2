import UserList from './components/UserList';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center pt-10">
      <h1 className="text-2xl font-bold mb-6">User List with Thunk</h1>
      <UserList />
    </div>
  );
}
