import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";
import { BsFillShieldLockFill } from "react-icons/bs";
import { AiOutlineSwapRight } from "react-icons/ai";
import styles from "./Login.module.css";

function Login() {
  const [loginUserName, setLoginUserName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginUserName || !loginPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5137/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUserName,
          password: loginPassword,
        }),
      });

      const text = await response.text();
      let data = {};
      try {
        data = JSON.parse(text);
      } catch {
        console.warn("Response is not valid JSON:", text);
      }

      if (response.ok) {
        if (data.token) {
          localStorage.setItem("token", data.token);
          setMessage("Login was successful!");
          setTimeout(() => navigate("/dashboard"), 1000);
        } else {
          setMessage("Token not received, please try again.");
        }
      } else {
        setMessage(data.message ||"The username or password is incorrect.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Error connecting to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.container}>
        <div className={styles.video}>
          <video src="/videos/video1.mp4" autoPlay loop muted />
          <div className={styles.footer}>
            <span className={styles.text}>Don't have an account?</span>
            <Link to="/register">
              <button className={styles.button}>Sign Up</button>
            </Link>
          </div>
        </div>

        <div className={styles.form}>
          <div className={styles.header}>
            <img src="/image/image1.jpg" alt="image1" />
            <h3>Welcome Back!</h3>
          </div>

          <form className={styles.formGride} onSubmit={handleLogin}>
            {message && <span className={styles.showMessage}>{message}</span>}

            <div className={styles.inputLogin}>
              <label htmlFor="username">Username</label>
              <div className={styles.inputIcon}>
                <FaUserShield className={styles.icon} />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter Your Username"
                  value={loginUserName}
                  onChange={(e) => setLoginUserName(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.inputLogin}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputIcon}>
                <BsFillShieldLockFill className={styles.icon} />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter Your Password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.buttonLogin}
              disabled={!loginUserName || !loginPassword || loading}
            >
              <span>{loading ? "Logging in..." : "Login"}</span>
              <AiOutlineSwapRight className={styles.icon} />
            </button>

            <span className={styles.forgetPassword}>
              Forget your password? <Link to="/reset">Click Here</Link>
            </span>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
