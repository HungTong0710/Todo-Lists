import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Board from '~/pages/Boards/_id'; // Đảm bảo đường dẫn chính xác
import RegisterPage from './pages/Auth/RegisterPage'; // Import trang đăng ký
import LoginPage from './pages/Auth/LoginPage'; // Import trang đăng nhập
import AddTodo from './pages/Edit/AddTodo'
import EditTodo from './pages/Edit/EditTodo'
function App() {
  return (
    <Router>
      <Routes>
        {/* Route cho Board */}
        <Route path="/board" element={<Board />} />

        {/* Route cho trang đăng ký */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Route cho trang đăng nhập */}
        <Route path="/login" element={<LoginPage />} />

        <Route path="/add" element={<AddTodo />} />

        <Route path="/edit/:todoId" element={<EditTodo />} />

        {/* Các route khác nếu có */}
      </Routes>
    </Router>
  );
}

export default App;