import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/30">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.5 9.5V6a1 1 0 011-1h13a1 1 0 011 1v3.5M4.5 9.5h15M4.5 9.5l-1 8a1 1 0 001 1h15a1 1 0 001-1l-1-8" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">MuscleMind</span>
        </Link>

        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm text-gray-300 font-medium">{user.name}</span>
            </div>
            <button onClick={handleLogout} className="btn-secondary text-sm px-3 py-1.5">
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
