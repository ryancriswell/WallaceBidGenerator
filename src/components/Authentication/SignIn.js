import React, { useState } from 'react';
import { signIn } from 'aws-amplify/auth';
import { TextField, Button, Typography, Box } from '@mui/material';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = { username: email, password: password };
      await signIn(user);
      window.location.reload();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundSize: 'cover',
      }}
    >
      <Box
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent white background
          padding: '20px',
          borderRadius: '8px',
          width: '300px',
          position: 'absolute',
          top: '20vh', // Position the box 30% from the top
          left: '50%',
          transform: 'translateX(-50%)', // Center horizontally
        }}
      >
        <Typography variant='h4' gutterBottom align='center'>
          Wallace Bids
        </Typography>
        {error && (
          <Typography variant='body1' color='error' gutterBottom align='center'>
            {error}
          </Typography>
        )}
        <form onSubmit={handleLogin} style={{ width: '100%' }}>
          <TextField
            label='Email'
            variant='outlined'
            margin='normal'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label='Password'
            variant='outlined'
            margin='normal'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type='password'
            fullWidth
            required
          />
          <Button
            type='submit'
            variant='contained'
            color='primary'
            fullWidth
            sx={{ marginTop: '15px' }}
          >
            Login
          </Button>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
