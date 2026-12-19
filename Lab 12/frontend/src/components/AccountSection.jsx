import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function AccountSection() {
  const { user, login, signup, logout } = useStore();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginFeedback, setLoginFeedback] = useState(null);

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupFeedback, setSignupFeedback] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await login(loginEmail, loginPassword);
    setLoginFeedback(res);
    if (res.ok) {
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const res = await signup(signupName, signupEmail, signupPassword);
    setSignupFeedback(res);
    if (res.ok) {
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
    }
  };

  if (user) {
    return (
      <section id="account" className="container py-5">
        <h2 className="section-title">Your Account</h2>
        <div className="form-card d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
          <div>
            <h4 className="mb-1">Signed in as {user.name}</h4>
            <p className="text-secondary mb-0">{user.email}</p>
          </div>
          <button
            type="button"
            className="btn btn-outline-info"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="account" className="container py-5">
      <h2 className="section-title">Your Account</h2>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="form-card">
            <h4>Login</h4>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email address"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
              {loginFeedback && (
                <p
                  className={`small mb-3 ${
                    loginFeedback.ok ? 'text-info' : 'text-danger'
                  }`}
                >
                  {loginFeedback.message}
                </p>
              )}
              <button className="btn btn-info w-100" type="submit">
                Login
              </button>
            </form>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-card">
            <h4>Sign Up</h4>
            <form onSubmit={handleSignup}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Full name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required
              />
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email address"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
              <input
                type="password"
                className="form-control mb-3"
                placeholder="Create password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
              {signupFeedback && (
                <p
                  className={`small mb-3 ${
                    signupFeedback.ok ? 'text-info' : 'text-danger'
                  }`}
                >
                  {signupFeedback.message}
                </p>
              )}
              <button className="btn btn-info w-100" type="submit">
                Create Account
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
