import React, { useState, useEffect } from 'react';
import { Box, Button, Typography, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const TodoPage = () => {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('access_token='))
        ?.split('=')[1];

      if (!token) {
        alert('You need to be authenticated. Redirecting to login...');
        navigate('/login'); // Điều hướng đến trang đăng nhập nếu không có token
        return;
      }

      try {
        const response = await fetch('http://localhost:8000/todos/todo', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`, // Gửi token trong header
          },
        });

        if (!response.ok) {
          throw new Error('Token is invalid or expired. Please log in again.');
        }

        const data = await response.json();
        setTodos(data);  // Lưu dữ liệu todo vào state
      } catch (error) {
        console.error('Error fetching todos:', error);
        alert('Error fetching todos. Please try again.');
      }
    };

    fetchTodos();
  }, [navigate]);

  const handleEdit = (todoId) => {
    navigate(`/edit/${todoId}`); // Điều hướng tới trang chỉnh sửa todo
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>Your Todo's</Typography>
      <Typography variant="h6" gutterBottom>List of your todo's</Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Info</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {todos.map((todo, index) => (
            <TableRow 
            key={todo._id} 
            className={todo.complete ? 'completed' : ''} 
            style={{
              backgroundColor: todo.complete ? '#d4edda' : 'transparent',  // Màu nền xanh cho todo đã hoàn thành
            }}
          >
            <TableCell>{index + 1}</TableCell>
            <TableCell className={todo.complete ? 'strike-through' : ''}>
              {todo.title}
            </TableCell>
            <TableCell>
              <Button
                variant="contained"
                color="info"
                onClick={() => handleEdit(todo._id)}  // Truyền `_id` của todo vào hàm edit
              >
                Edit
              </Button>
            </TableCell>
          </TableRow>
          ))}
        </TableBody>
      </Table>

      <Link to="/add" style={{ textDecoration: 'none' }}>
        <Button variant="contained" color="primary" sx={{ marginTop: 2 }}>
          Add a new todo
        </Button>
      </Link>
    </Box>
  );
};

export default TodoPage;
