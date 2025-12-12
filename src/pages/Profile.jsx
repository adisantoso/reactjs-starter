import { useAuth } from "../store/useAuth";

export default function Profile() {
  const user = useAuth((state) => state.user);
  const handleLogout = () => useAuth.getState().logout();

  return (
    <div>
      <div className="bg-white rounded-lg p-4 shadow flex items-center gap-4 max-w-lg">
        <img
          src={user?.image}
          className="w-20 h-20 rounded-full border object-cover"
        />

        <div>
          <h2 className="text-xl font-semibold">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="text-gray-600">@{user?.username}</p>
          <p className="text-gray-600 text-sm">{user?.email}</p>
                  <button
          onClick={handleLogout}
          className="mt-5 p-2 text-left text-red-600 hover:bg-red-100 rounded"
        >Logout
        </button>
        </div>
      </div>
    </div>
  );
}
