import React from 'react';

function Login() {
  return (
    <div className='login'>
      <h2>Login</h2>
      <div className='logn'>
      <form>
        <input type="email" placeholder="Email" /><br /><br/>
        <input type="password" placeholder="Password" /><br /><br></br>
        <button type="button">Login</button>
      </form>
      </div>
      <p>No account? <a href="/signup">Sign up</a></p>
    </div>
  );
}

export default Login;
