import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, MapPin, Link as LinkIcon, Building, Users, Calendar, Loader2 } from 'lucide-react';


export default function ProfileData() {
  const [username, setUsername] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUserData = async (searchUsername) => {
    if (!searchUsername.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(
        `https://api.github.com/users/${searchUsername}`
      );
      setUsers((prev) => {
        const exists = prev.some(user => user.login === response.data.login);
        if (exists) return prev;
        return [...prev, response.data];
      });
      setUsername('');
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.status === 404
          ? 'User not found'
          : 'Failed to fetch user data');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchUserData(username);
  };

  useEffect(() => {
    fetchUserData('2300030989');
    fetchUserData('sreekrishna143');
    fetchUserData('2300031507');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">GitHub Profile Explorer</h1>
          <p className="text-slate-600">Search and view GitHub user profiles</p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-3">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username"
              className="flex-1 px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent shadow-sm"
            />
            <button
              type="submit"
              disabled={loading || !username.trim()}
              className="px-8 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-md hover:shadow-lg flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Loading
                </>
              ) : (
                <>
                  <User className="w-5 h-5" />
                  Search
                </>
              )}
            </button>
          </div>
          {error && (
            <p className="mt-3 text-red-600 text-sm text-center">{error}</p>
          )}
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.login}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="h-32 bg-gradient-to-r from-slate-600 to-slate-800"></div>
              <div className="relative px-6 pb-6">
                <div className="flex justify-center">
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="w-24 h-24 rounded-full border-4 border-white shadow-lg -mt-12"
                  />
                </div>
                <div className="text-center mt-4">
                  <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
                  <p className="text-slate-500 text-sm">@{user.login}</p>
                </div>

                {user.bio && (
                  <p className="mt-4 text-slate-600 text-sm text-center line-clamp-3">
                    {user.bio}
                  </p>
                )}

                <div className="mt-6 space-y-3">
                  {user.company && (
                    <div className="flex items-center text-slate-600 text-sm">
                      <Building className="w-4 h-4 mr-2 text-slate-400" />
                      <span>{user.company}</span>
                    </div>
                  )}
                  {user.location && (
                    <div className="flex items-center text-slate-600 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                      <span>{user.location}</span>
                    </div>
                  )}
                  {user.blog && (
                    <div className="flex items-center text-slate-600 text-sm">
                      <LinkIcon className="w-4 h-4 mr-2 text-slate-400" />
                      <a
                        href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-slate-800 truncate"
                      >
                        {user.blog}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center text-slate-600 text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                    <span>Joined {new Date(user.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-slate-50 rounded-lg py-3">
                    <div className="text-2xl font-bold text-slate-800">{user.public_repos}</div>
                    <div className="text-xs text-slate-500">Repos</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg py-3">
                    <div className="text-2xl font-bold text-slate-800">{user.followers}</div>
                    <div className="text-xs text-slate-500">Followers</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg py-3">
                    <div className="text-2xl font-bold text-slate-800">{user.following}</div>
                    <div className="text-xs text-slate-500">Following</div>
                  </div>
                </div>

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full text-center py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                >
                  View Profile
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
