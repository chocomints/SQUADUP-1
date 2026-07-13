function LoginPage({ onStart }) {
  return (
    <div className="app">
      <div className="login-card">
        <h1 className="logo">SQUADUP</h1>

        <p className="tagline">Find Your Squad.</p>

        <button className="start-btn" onClick={onStart}>
          はじめる
        </button>
      </div>
    </div>
  );
}

export default LoginPage;