import styles from "./Register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";
import { BsFillShieldLockFill } from "react-icons/bs";
import { AiOutlineSwapRight } from "react-icons/ai";
import { useState } from "react";

function Register() {
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const createUser = async (event) => {
    event.preventDefault();

    if (!userName || !password || !repeatPassword) {
      setStatusMessage("Please fill all fields.");
      return;
    }

    if (password !== repeatPassword) {
      setStatusMessage("Passwords do not match!");
      return;
    }

    setLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch("http://localhost:5137/auth/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: userName,
          password: password,
        }),
      });

      if (response.status === 201) {
        setStatusMessage("User registered successfully!");
        setTimeout(() => navigate("/"), 1000);
      } else if (response.status === 1000) {
        const data = await response.json();
        setStatusMessage(data.message || "User already exists");
      } else {
        setStatusMessage("Error occurred while registering.");
      }
    } catch (error) {
      console.error(error);
      setStatusMessage("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.RegestorPage}>
      <div className={styles.container}>
        <div className={styles.video}>
          <video src="/videos/video1.mp4" autoPlay loop muted />

          <div className={styles.footer}>
            <span className={styles.text}>Have an account?</span>
            <Link to={"/"}>
              <button className={styles.button}>Login</button>
            </Link>
          </div>
        </div>

        <div className={styles.form}>
          <div className={styles.header}>
            <img src="/image/image1.jpg" alt="image1" />
            <h3>Let Us Know You!</h3>
          </div>

          <form onSubmit={createUser} className={styles.formGride}>
            {statusMessage && (
              <span className={styles.showMessage}>{statusMessage}</span>
            )}

            <div className={styles.inputRegester}>
              <label htmlFor="username">Username</label>
              <div className={styles.inputIcon}>
                <FaUserShield className={styles.icon} />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter Your Username"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.inputLogin}>
              <label htmlFor="repeatPassword">Repeat Password</label>
              <div className={styles.inputIcon}>
                <BsFillShieldLockFill className={styles.icon} />
                <input
                  type="password"
                  id="repeatPassword"
                  placeholder="Enter Your Password Again"
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.buttonLogin}
              disabled={loading}
            >
              <span>{loading ? "Registering..." : "Register"}</span>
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

export default Register;
