import React, { useRef } from 'react';
import './LoginScreen.css';

function LoginScreen({ setUser }) {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const signIn = (e) => {
    e.preventDefault();
    // In a real app, you'd validate with Firebase here.
    // For this demo, we just log the user in visually.
    setUser({ email: emailRef.current.value });
  };

  return (
    <div className="loginScreen">
      <div className="loginScreen__background">
        <img 
          className="loginScreen__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" 
          alt="Netflix Logo" 
        />
        <button onClick={() => setUser(true)} className="loginScreen__button">
          Sign In
        </button>
        <div className="loginScreen__gradient" />
      </div>

      <div className="loginScreen__body">
          <form>
            <h1>Sign In</h1>
            <input ref={emailRef} placeholder="Email or mobile number" type="email" />
            <input ref={passwordRef} placeholder="Password" type="password" />
            <button type="submit" onClick={signIn}>Sign In</button>
            
            <h4>
              <span className="loginScreen__gray">New to Netflix? </span> 
              <span className="loginScreen__link" onClick={() => setUser(true)}>Sign up now.</span>
            </h4>
          </form>
      </div>
    </div>
  );
}

export default LoginScreen;