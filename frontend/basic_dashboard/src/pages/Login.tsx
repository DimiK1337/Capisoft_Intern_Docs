import type { SyntheticEvent } from "react";

interface LoginProps {
  onLogin: () => void;
};

const Login = ({ onLogin }: LoginProps) => {

  const onSubmit = (e: SyntheticEvent) => { 

    console.log("in onSubmit in Login Comp")
    e.preventDefault();

    onLogin();
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Enter your email: </label>
        <input type="email" id="email"/>
        <br />
        <label htmlFor="password">Enter your password: </label>
        <input type="password" id="password"/>
        <br />
        <button type="submit">Sign in!</button>
      </form>
    </div>
  );
};

export default Login;