import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    phone: ""
  });

  const registerUser = async () => {

    try {

      await axios.post(
        "http://localhost:8081/api/auth/register",
        user
      );

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      alert("Registration Failed");

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        fontFamily: "Segoe UI"
      }}
    >

      {/* LEFT SIDE */}

      <div
        style={{
          flex: 1,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center",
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
            flexDirection: "column",
            justifyContent: "center",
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
            Fight Hunger,
            Share Hope
          </h1>

          <p
            style={{
              fontSize: "20px",
              maxWidth: "500px",
              lineHeight: "1.7"
            }}
          >
            Join our food rescue community
            and help connect donors,
            volunteers and families in need.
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
          justifyContent: "center",
          alignItems: "center",
          padding: "40px"
        }}
      >

        <div
          style={{
            width: "100%",
            maxWidth: "500px",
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
              color: "#1b5e20",
              marginBottom: "10px"
            }}
          >
            Create Account
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "#777",
              marginBottom: "30px"
            }}
          >
            Join Smart Food Management
          </p>

          <input
            placeholder="Full Name"
            style={inputStyle}
            onChange={(e) =>
              setUser({
                ...user,
                name: e.target.value
              })
            }
          />

          <input
            placeholder="Email Address"
            style={inputStyle}
            onChange={(e) =>
              setUser({
                ...user,
                email: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            style={inputStyle}
            onChange={(e) =>
              setUser({
                ...user,
                password: e.target.value
              })
            }
          />

          <input
            placeholder="Phone Number"
            style={inputStyle}
            onChange={(e) =>
              setUser({
                ...user,
                phone: e.target.value
              })
            }
          />

          <select
            style={inputStyle}
            onChange={(e) =>
              setUser({
                ...user,
                role: e.target.value
              })
            }
          >

            <option value="">
              Select Role
            </option>

            <option value="USER">
              User
            </option>

            <option value="VOLUNTEER">
              Volunteer
            </option>

          </select>

          <button
            onClick={registerUser}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg,#2e7d32,#4caf50)",
              color: "white",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "15px"
            }}
          >
            Create Account
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: "25px"
            }}
          >
            Already have an account?
            {" "}
            <Link
              to="/login"
              style={{
                color: "#2e7d32",
                fontWeight: "bold",
                textDecoration: "none"
              }}
            >
              Sign In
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

export default Register;