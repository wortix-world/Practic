import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

function AccountAction() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="max-w-36 truncate text-sm text-gray-700" title={user.email}>
          {user.email}
        </span>
        <button
          type="button"
          onClick={() => logout()}
          className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
        >
          Выйти
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => navigate("/login")}
      className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
    >
      Войти
    </button>
  );
}

export default AccountAction;
