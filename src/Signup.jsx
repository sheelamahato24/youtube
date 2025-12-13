import React from 'react';

function Signup() {
  return (
    <div className='sign'>
      <h2>Signup</h2>
      <div className='logn'>
      <form>
        <input type="email" placeholder="Email" /><br /><br/>
        <input type="password" placeholder="Password" /><br /><br></br>
        <button type="button">Login</button>
      </form>
      </div>
      <p>No account? <a href="/signup">Signup</a></p>
    </div>
  );
}

export default Signup;
