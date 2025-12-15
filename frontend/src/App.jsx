import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import BookModule from './modules/books/BookModule';
import MemberModule from './modules/members/MemberModule';
import IssueModule from './modules/issues/IssueModule';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books/*" element={<BookModule />} />
            <Route path="/members/*" element={<MemberModule />} />
            <Route path="/issues/*" element={<IssueModule />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
