import { useState } from 'react';
import Navbar from './components/Navbar';
import ProfileData from './components/ProfileData';
import AddStudent from './components/AddStudent';

function App() {
  const [currentPage, setCurrentPage] = useState('profile');

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      {currentPage === 'profile' ? <ProfileData /> : <AddStudent />}
    </div>
  );
}

export default App;
