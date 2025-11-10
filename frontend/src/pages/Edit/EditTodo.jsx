import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, Container, MenuItem, Select, InputLabel, FormControl, Checkbox, FormControlLabel } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

const EditTodo = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(1);
  const [complete, setComplete] = useState(false);
  const { todoId } = useParams(); // Lấy ID từ URL
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodo = async () => {
      const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('access_token='))?.split('=')[1];

      if (!token) {
        alert('You need to be authenticated');
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`http://localhost:8000/todos/todo/${todoId}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setTitle(data.title);
          setDescription(data.description);
          setPriority(data.priority);
          setComplete(data.complete);
        } else {
          alert('Todo not found');
          navigate('/board');
        }
      } catch (error) {
        console.error('Error fetching todo:', error);
        alert('An error occurred. Please try again.');
      }
    };

    fetchTodo();
  }, [todoId, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith('access_token='))?.split('=')[1];

    if (!token) {
      alert('Authentication token not found');
      navigate('/login');
      return;
    }

    const payload = {
      title,
      description,
      priority,
      complete,
    };

    try {
      const response = await fetch(`http://localhost:8000/todos/todo/${todoId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        navigate('/board'); // Quay lại trang todo sau khi sửa thành công
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.detail}`);
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      alert('An error occurred. Please try again.');
    }
  };

  const handleDelete = async () => {
    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith('access_token='))?.split('=')[1];

    if (!token) {
      alert('Authentication token not found');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/todos/todo/${todoId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        navigate('/board'); // Quay lại trang todo sau khi xoá
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.detail}`);
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h5" gutterBottom>Let's edit your todo!</Typography>

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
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
            multiline
            rows={4}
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

          <FormControlLabel
            control={<Checkbox checked={complete} onChange={(e) => setComplete(e.target.checked)} />}
            label="Complete"
          />

          <Button type="submit" fullWidth variant="contained" color="primary" sx={{ marginTop: 2 }}>
            Edit your todo
          </Button>
          <Button onClick={handleDelete} fullWidth variant="contained" color="error" sx={{ marginTop: 2 }}>
            Delete
          </Button>
          <Button onClick={() => navigate('/board')} fullWidth variant="contained" sx={{ marginTop: 2 }}>
            Back
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default EditTodo;
