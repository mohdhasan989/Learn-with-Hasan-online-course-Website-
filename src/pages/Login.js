import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // 👉 later connect Django backend
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        backgroundImage: "url('/images/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >

      {/* 🔥 Login Card */}
      <div
        className="card p-4 shadow"
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "rgba(255,255,255,0.9)"
        }}
      >
        <h3 className="text-center mb-4">Login</h3>

        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
          />
        </div>

        {/* ✅ Login Button */}
        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* ✅ Forgot Password */}
        <div className="text-center mt-3">
          <Link to="/forgot">Forgot Password?</Link>
        </div>
      </div>

    </div>
  );
}

export default Login;