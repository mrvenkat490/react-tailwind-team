import Header from './components/header';
import UserList from './components/userList';
import Footer from './components/Footer';

function App() {
  const users = [
    { id: 1, name: "Gandhi", role: "Developer" },
    { id: 2, name: "Venky", role: "Designer" },
    { id: 3, name: "Shreyas", role: "Manager" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header title="React + Tailwind CSS Task 1" />
      <main className="flex-1 p-6">
        <UserList users={users} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
