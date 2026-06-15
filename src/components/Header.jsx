import { Music, LogOut, Settings, Home, Search, Library } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-surface border-b border-gray-700 sticky top-0 z-40">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-primary">
            <Music size={28} className="text-hover" />
            <span className="text-2xl font-bold">MusicAI</span>
          </div>
        </div>

        {user ? (
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition"
              >
                <Home size={20} />
                <span>Home</span>
              </button>
              <button
                onClick={() => navigate('/search')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition"
              >
                <Search size={20} />
                <span>Search</span>
              </button>
              <button
                onClick={() => navigate('/library')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition"
              >
                <Library size={20} />
                <span>Library</span>
              </button>
            </nav>

            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 hover:bg-gray-800 rounded-full px-3 py-2 transition"
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden md:inline text-sm">{user.username}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-surface border border-gray-700 rounded-lg shadow-lg py-2 w-40">
                  <button
                    onClick={() => {
                      navigate(`/profile/${user._id}`);
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 flex items-center gap-2"
                  >
                    <Settings size={16} />
                    <span>Profile</span>
                  </button>
                  {user.isAdmin && (
                    <button
                      onClick={() => {
                        navigate('/admin');
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-700 flex items-center gap-2"
                    >
                      <Settings size={16} />
                      <span>Admin Panel</span>
                    </button>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 text-red-400 flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 text-white hover:bg-gray-800 rounded-full transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-6 py-2 bg-primary text-black rounded-full font-semibold hover:bg-hover transition"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
