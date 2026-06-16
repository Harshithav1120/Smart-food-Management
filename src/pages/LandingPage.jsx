import { useNavigate } from "react-router-dom";

function LandingPage() {

  const navigate = useNavigate();

  return (
    <div>

      {/* Hero Section */}
      <section
        style={{
          background:
            "linear-gradient(to right,#2e7d32,#4caf50)",
          color: "white",
          textAlign: "center",
          padding: "100px 20px"
        }}
      >
        <h1>Smart Food Management System</h1>

        <h2>
          Reducing Food Waste,
          Feeding Communities
        </h2>

        <p>
          Connecting Donors,
          Volunteers and People in Need
        </p>

        <br />

        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "12px 25px",
            margin: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          style={{
            padding: "12px 25px",
            margin: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Register
        </button>

      </section>

      {/* Impact Section */}
      <section
        style={{
          padding: "50px",
          textAlign: "center"
        }}
      >
        <h2>Our Impact</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap"
          }}
        >
          <div>
            <h1>500+</h1>
            <p>Meals Donated</p>
          </div>

          <div>
            <h1>120+</h1>
            <p>Families Helped</p>
          </div>

          <div>
            <h1>25+</h1>
            <p>Volunteers</p>
          </div>

          <div>
            <h1>100+</h1>
            <p>Food Requests</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{
          background: "#f4f6f9",
          padding: "50px",
          textAlign: "center"
        }}
      >
        <h2>How It Works</h2>

        <h3>
          Donate ➜ Admin Approves ➜ Volunteer Picks Up ➜ Delivered To Needy
        </h3>
      </section>

      {/* Features */}
      <section
        style={{
          padding: "50px",
          textAlign: "center"
        }}
      >
        <h2>Platform Features</h2>

        <p>🍱 Food Donation Management</p>

        <p>🚨 Emergency Food Requests</p>

        <p>🛒 Food Marketplace</p>

        <p>🚚 Volunteer Assignment & Delivery</p>

        <p>📍 Location Based Support</p>

        <p>📊 Real-Time Tracking</p>
      </section>

      {/* Success Stories */}
      <section
        style={{
          background: "#f4f6f9",
          padding: "50px",
          textAlign: "center"
        }}
      >
        <h2>Success Stories</h2>

        <p>✅ 2500+ Meals Delivered</p>

        <p>✅ 500+ Families Supported</p>

        <p>✅ 100+ Successful Donations</p>

        <p>✅ Food Waste Reduced Across Communities</p>
      </section>

      {/* Contact Section */}
      <footer
        style={{
          background: "#1b5e20",
          color: "white",
          padding: "40px",
          textAlign: "center"
        }}
      >
        <h3>
          Smart Food Management System
        </h3>

        <p>
          Reducing Food Waste & Feeding Communities
        </p>

        <br />

        <p>
          📞 +91 9876543210
        </p>

        <p>
          📧 support@smartfood.org
        </p>

        <p>
          📍 Coimbatore, Tamil Nadu
        </p>

        <hr />

        <p>
          © 2026 Smart Food Management System.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default LandingPage;