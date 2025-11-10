import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Container, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AddTodo = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(1);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith('access_token='))?.split('=')[1];

    if (!token) {
      alert('You need to be authenticated');
      navigate('/login');
      return;
    }

    const payload = {
      title: title,
      description: description,
      priority: priority,
      complete: false,
    };

    try {
      const response = await fetch('http://localhost:8000/todos/todo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert('Todo added successfully');
        navigate('/board'); // Redirect to the Todo list page
      } else {
  const errorData = await response.json(); // <== thêm dòng này trước
  const message = Array.isArray(errorData.detail)
    ? errorData.detail[0].msg
    : errorData.detail;
  alert(`Error: ${message}`);
}
    } catch (error) {
      console.error('Error:', error);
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
        <Typography variant="h5">Make a new todo</Typography>

        <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: 1 }}>
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            margin="normal"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Priority</InputLabel>
            <Select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              label="Priority"
            >
              <MenuItem value={1}>1</MenuItem>
              <MenuItem value={2}>2</MenuItem>
              <MenuItem value={3}>3</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ marginTop: 2 }}
          >
            Add new todo
          </Button>

          <Button
            variant="outlined"
            color="secondary"
            sx={{ marginTop: 1 }}
            onClick={() => navigate('/board')}
          >
            Back
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default AddTodo;
