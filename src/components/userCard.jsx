function UserCard({ name, role }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
  <h2 className="text-xl font-semibold">{name}</h2>
  <p className="text-gray-600">{role}</p>
</div>

  );
}

export default UserCard;
