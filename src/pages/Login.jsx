import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const login = async () => {

    try {

      const response =
        await axios.post(
          "http://localhost:8081/api/auth/login",
          {
            email,
            password
          }
        );

      const user =
        response.data;

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      alert(
        "Login Successful"
      );

      if (
        user.role?.toUpperCase() ===
        "ADMIN"
      ) {

        navigate("/admin");

      } else if (
        user.role?.toUpperCase() ===
        "VOLUNTEER"
      ) {

        navigate("/volunteer");

      } else {

        navigate("/user");

      }

    } catch (error) {

      alert(
        "Invalid Email or Password"
      );

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex"
      }}
    >

      {/* LEFT SIDE */}

      <div
        style={{
          flex: 1,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200')",
          backgroundSize: "cover",
          backgroundPosition:
            "center",
          position: "relative"
        }}
      >

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent:
              "center",
            flexDirection:
              "column",
            padding: "60px",
            color: "white"
          }}
        >

          <h1
            style={{
              fontSize: "55px",
              marginBottom: "20px"
            }}
          >
            Welcome Back
          </h1>

          <p
            style={{
              fontSize: "20px",
              maxWidth: "500px",
              lineHeight: "1.8"
            }}
          >
            Continue helping
            communities and
            reducing food waste.
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div
        style={{
          flex: 1,
          background:
            "linear-gradient(135deg,#f5f7fa,#ffffff)",
          display: "flex",
          justifyContent:
            "center",
          alignItems:
            "center"
        }}
      >

        <div
          style={{
            width: "450px",
            background: "white",
            padding: "40px",
            borderRadius: "25px",
            boxShadow:
              "0 15px 35px rgba(0,0,0,0.12)"
          }}
        >

          <h1
            style={{
              textAlign: "center",
              color: "#1b5e20"
            }}
          >
            Login
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "#777",
              marginBottom:
                "30px"
            }}
          >
            Smart Food Management
          </p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              marginBottom:
                "20px"
            }}
          >

            <label>

              <input
                type="checkbox"
                onChange={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              />

              Show Password

            </label>

            <Link
              to="/forgot-password"
              style={{
                color:
                  "#2e7d32",
                textDecoration:
                  "none",
                fontWeight:
                  "bold"
              }}
            >
              Forgot Password?
            </Link>

          </div>

          <button
            onClick={login}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius:
                "12px",
              background:
                "linear-gradient(135deg,#2e7d32,#4caf50)",
              color: "white",
              fontSize: "18px",
              fontWeight:
                "bold",
              cursor: "pointer"
            }}
          >
            Login
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: "20px"
            }}
          >
            Don't have an account?

            <Link
              to="/register"
              style={{
                color:
                  "#2e7d32",
                fontWeight:
                  "bold",
                textDecoration:
                  "none",
                marginLeft:
                  "5px"
              }}
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "15px",
  boxSizing: "border-box"
};

export default Login;