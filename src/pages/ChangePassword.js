function ChangePassword() {
  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Change Password</h3>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Current Password"
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="New Password"
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Confirm New Password"
          />
        </div>

        <button className="btn btn-success w-100">
          Update Password
        </button>
      </div>
    </div>
  );
}

export default ChangePassword;