import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    firstName: '',
    lastName: '',
    role: '',
    phoneNumber: '',
    password: '',
    password2: '',
  });
  
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { password, password2 } = formData;

    // Kiểm tra mật khẩu có trùng khớp không
    if (password !== password2) {
      setErrorMessage('Passwords do not match');
      return;
    }

    const payload = {
      email: formData.email,
      username: formData.username,
      first_name: formData.firstName,
      last_name: formData.lastName,
      role: formData.role,
      phone_number: formData.phoneNumber,
      password: formData.password,
    };

    try {
      const response = await fetch('http://localhost:8000/auth/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      // Kiểm tra nếu phản hồi từ server không phải là OK (status 200-299)
      if (!response.ok) {
        const errorData = await response.json();
        setErrorMessage(errorData.message || 'An error occurred during registration.');
        return;
      }

      // Nếu thành công, chuyển hướng đến trang đăng nhập
      navigate('/login');
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred. Please try again.');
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
        <Typography variant="h5">Register</Typography>
        
        {/* Hiển thị thông báo lỗi nếu có */}
        {errorMessage && <Typography color="error">{errorMessage}</Typography>}

        <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: 1 }}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Username"
            variant="outlined"
            fullWidth
            margin="normal"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="First Name"
            variant="outlined"
            fullWidth
            margin="normal"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Last Name"
            variant="outlined"
            fullWidth
            margin="normal"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Role"
            variant="outlined"
            fullWidth
            margin="normal"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Phone Number"
            variant="outlined"
            fullWidth
            margin="normal"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
          <TextField
            label="Verify Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            name="password2"
            value={formData.password2}
            onChange={handleInputChange}
            required
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ marginTop: 2 }}
          >
            Sign up
          </Button>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 1 }}>
            <Link href="/login" variant="body2" color="inherit">
              Already have an account?
            </Link>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export default RegisterPage;
