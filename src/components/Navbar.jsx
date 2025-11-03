import { Menu, User, UserPlus } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ onNavigate, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-slate-800 to-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-white text-xl font-bold tracking-wide">
              Data Management System
            </h1>
          </div>

          <div className="hidden md:flex space-x-4">
            <button
              onClick={() => onNavigate('profile')}
              className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'profile'
                  ? 'bg-slate-700 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <User className="w-5 h-5 mr-2" />
              Profile Data
            </button>
            <button
              onClick={() => onNavigate('student')}
              className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'student'
                  ? 'bg-slate-700 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Add Student
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800 px-4 py-2 space-y-2">
          <button
            onClick={() => {
              onNavigate('profile');
              setIsOpen(false);
            }}
            className={`flex items-center w-full px-4 py-2 rounded-lg transition-all duration-200 ${
              currentPage === 'profile'
                ? 'bg-slate-700 text-white'
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <User className="w-5 h-5 mr-2" />
            Profile Data
          </button>
          <button
            onClick={() => {
              onNavigate('student');
              setIsOpen(false);
            }}
            className={`flex items-center w-full px-4 py-2 rounded-lg transition-all duration-200 ${
              currentPage === 'student'
                ? 'bg-slate-700 text-white'
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Add Student
          </button>
        </div>
      )}
    </nav>
  );
}
