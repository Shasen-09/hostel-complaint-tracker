function HomePage() {
  return (
    <main>
      <h1>Welcome</h1>
      <p>
        Sign in or create an account to continue.
      </p>

      <div >
        <a>
          Login
        </a>
        <a href="/register" >
          Register
        </a>
      </div>
    </main>
  );
}

export default HomePage;