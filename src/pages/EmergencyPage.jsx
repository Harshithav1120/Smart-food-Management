import React, { useState } from "react";
import axios from "axios";

function EmergencyPage() {

  const [reporterName, setReporterName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [priority, setPriority] =
    useState("HIGH");

  const createEmergencyAlert =
    async () => {

      try {

        await axios.post(
          "http://localhost:8081/api/emergency",
          {
            reporterName,
            phone,
            location,
            description,
            priority
          }
        );

        alert(
          "Emergency Request Sent Successfully"
        );

        setReporterName("");
        setPhone("");
        setLocation("");
        setDescription("");
        setPriority("HIGH");

      } catch (error) {

        console.error(error);

        alert(
          "Failed to Send Emergency Request"
        );
      }
    };

  return (

    <div
      style={{
        background: "#f5f7fa",
        minHeight: "100vh"
      }}
    >

      {/* HERO */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#d32f2f,#ff5252)",
          color: "white",
          textAlign: "center",
          padding: "80px 30px"
        }}
      >

        <h1
          style={{
            fontSize: "55px",
            marginBottom: "10px"
          }}
        >
          🚨 Emergency Food Support
        </h1>

        <p
          style={{
            fontSize: "20px"
          }}
        >
          Immediate assistance for
          urgent food needs.
        </p>

      </div>

      {/* INFO CARDS */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "-40px"
        }}
      >

        <div style={infoCard}>
          <h2>⚡ Fast Response</h2>
          <p>
            Requests are reviewed
            immediately.
          </p>
        </div>

        <div style={infoCard}>
          <h2>🚚 Volunteer Network</h2>
          <p>
            Nearby volunteers get
            notified quickly.
          </p>
        </div>

        <div style={infoCard}>
          <h2>🍱 Food Assistance</h2>
          <p>
            Help reaches families
            as soon as possible.
          </p>
        </div>

      </div>

      {/* FORM */}

      <div
        style={{
          maxWidth: "900px",
          margin: "40px auto",
          background: "white",
          borderRadius: "25px",
          padding: "40px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            color: "#d32f2f",
            marginBottom: "25px"
          }}
        >
          Emergency Request Form
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: "20px"
          }}
        >

          <input
            placeholder="Full Name"
            value={reporterName}
            onChange={(e) =>
              setReporterName(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) =>
              setLocation(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(
                e.target.value
              )
            }
            style={inputStyle}
          >
            <option value="LOW">
              🟢 LOW
            </option>

            <option value="MEDIUM">
              🟡 MEDIUM
            </option>

            <option value="HIGH">
              🔴 HIGH
            </option>

          </select>

        </div>

        <br />

        <textarea
          placeholder="Describe the emergency situation..."
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          rows="6"
          style={{
            ...inputStyle,
            width: "100%",
            resize: "none"
          }}
        />

        <button
          onClick={
            createEmergencyAlert
          }
          style={submitBtn}
          onMouseEnter={(e) => {
            e.target.style.transform =
              "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform =
              "scale(1)";
          }}
        >
          🚨 Send Emergency Request
        </button>

      </div>

      {/* HELP SECTION */}

      <div
        style={{
          maxWidth: "1000px",
          margin: "30px auto",
          background: "#fff3f3",
          borderLeft:
            "8px solid #d32f2f",
          padding: "30px",
          borderRadius: "15px"
        }}
      >

        <h2
          style={{
            color: "#d32f2f"
          }}
        >
          Emergency Support Process
        </h2>

        <p>
          1️⃣ Submit your emergency request.
        </p>

        <p>
          2️⃣ Admin reviews and approves.
        </p>

        <p>
          3️⃣ Volunteers receive notification.
        </p>

        <p>
          4️⃣ Food is delivered as quickly as possible.
        </p>

      </div>

    </div>

  );
}

const infoCard = {
  background: "white",
  width: "280px",
  padding: "25px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.1)"
};

const inputStyle = {
  padding: "14px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  fontSize: "15px"
};

const submitBtn = {
  marginTop: "25px",
  background:
    "linear-gradient(135deg,#d32f2f,#ff5252)",
  color: "white",
  border: "none",
  padding: "15px 30px",
  borderRadius: "30px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
  transition: "0.3s"
};

export default EmergencyPage;