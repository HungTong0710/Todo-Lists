import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Container, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom'; 
const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


  useEffect(() => {
    const token = document.cookie.split('; ').find(row => row.startsWith('access_token='));
    if (token) {
      navigate('/board');  // Nếu đã có token, chuyển hướng đến trang Board
    }
  }, [navigate]); 

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    const payload = new URLSearchParams();
    payload.append('username', username);
    payload.append('password', password);
  
    try {
      const response = await fetch('http://localhost:8000/auth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload.toString(),
      });
  
      console.log('Response status:', response.status);  // Kiểm tra mã trạng thái
  
      if (response.ok) {
        // Xử lý thành công
        const data = await response.json();
        console.log('Response data:', data);  // Kiểm tra dữ liệu trả về từ API
        // Lưu token vào cookie
        document.cookie = `access_token=${data.access_token}; path=/`;
        alert('Đăng nhập thành công!');   // ✅ Thông báo thành công
        navigate('/board'); 
      } else {
        // Xử lý lỗi
        const errorData = await response.json();
        console.log('Error data:', errorData);  // In ra dữ liệu lỗi
        alert(`Error: ${errorData.detail}`);
      }
    } catch (error) {
      console.error('Error:', error);  // In ra lỗi trong console
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 2,
          border: '1px solid #ddd',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5">Login</Typography>
        
        <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: 1 }}>
          <TextField
            label="Username"
            variant="outlined"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ marginTop: 2 }}
          >
            Login
          </Button>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 1 }}>
            <Link href="/register" variant="body2" color="inherit">
              Register?
            </Link>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export default LoginPage;
