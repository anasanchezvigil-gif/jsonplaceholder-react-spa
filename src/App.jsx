import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';
import Posts from './pages/Posts';
import UserPosts from './pages/UserPosts';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usuarios" element={<Users />} />
            <Route path="/usuarios/:id" element={<UserPosts />} />
            <Route path="/publicaciones" element={<Posts />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="bg-white border-top py-3 mt-5">
          <div className="container text-center text-muted small">
            WDFRT1 • Consumo de API JSONPlaceholder con React & React Router
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;