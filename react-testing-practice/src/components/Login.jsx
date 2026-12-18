function Login() {

  return (
    <div>
      <h2>Login Form</h2>

      <form>
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          placeholder="Enter email"
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;