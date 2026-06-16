import React, { useState, useEffect } from "react";
import axios from "axios";

function DonateFood() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [donations, setDonations] =
    useState([]);

  const [formData, setFormData] =
    useState({
      foodName: "",
      quantity: "",
      donorName: user?.name || "",
      donorPhone: "",
      pickupAddress: "",
    });

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8081/api/donations"
      );

      setDonations(res.data);

    } catch (err) {

      console.error(err);

    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const submitDonation = async () => {

    try {

      await axios.post(
        "http://localhost:8081/api/donations",
        formData
      );

      alert(
        "Donation Submitted Successfully"
      );

      setFormData({
        foodName: "",
        quantity: "",
        donorName: user?.name || "",
        donorPhone: "",
        pickupAddress: "",
      });

      fetchDonations();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to Submit Donation"
      );
    }
  };

  return (

    <div
      style={{
        background: "#f4f7f9",
        minHeight: "100vh"
      }}
    >

      {/* HERO */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#1b5e20,#4caf50)",
          color: "white",
          padding: "80px 40px",
          textAlign: "center"
        }}
      >

        <h1
          style={{
            fontSize: "55px",
            marginBottom: "15px"
          }}
        >
          🍱 Donate Food
        </h1>

        <p
          style={{
            fontSize: "20px"
          }}
        >
          Share food. Reduce waste.
          Feed communities.
        </p>

      </div>

      {/* STATS */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginTop: "-40px",
          flexWrap: "wrap"
        }}
      >

        <div style={statCard}>
          <h1>{donations.length}</h1>
          <p>Total Donations</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              donations.filter(
                d => d.status === "DELIVERED"
              ).length
            }
          </h1>
          <p>Delivered</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              donations.filter(
                d => d.status === "PENDING"
              ).length
            }
          </h1>
          <p>Pending</p>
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
            color: "#1b5e20",
            marginBottom: "25px"
          }}
        >
          Create Food Donation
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
            type="text"
            name="foodName"
            placeholder="Food Name"
            value={formData.foodName}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="donorPhone"
            placeholder="Phone Number"
            value={formData.donorPhone}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="pickupAddress"
            placeholder="Pickup Address"
            value={formData.pickupAddress}
            onChange={handleChange}
            style={inputStyle}
          />

        </div>

        <button
          onClick={submitDonation}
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
          Donate Food
        </button>

      </div>

      {/* HISTORY */}

      <div
        style={{
          maxWidth: "1200px",
          margin: "30px auto",
          background: "white",
          borderRadius: "25px",
          padding: "30px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        <h2
          style={{
            color: "#1b5e20",
            marginBottom: "20px"
          }}
        >
          Donation History
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>

            <tr
              style={{
                background:
                  "#2e7d32",
                color: "white"
              }}
            >
              <th style={th}>ID</th>
              <th style={th}>Food</th>
              <th style={th}>Qty</th>
              <th style={th}>Status</th>
              <th style={th}>Volunteer</th>
            </tr>

          </thead>

          <tbody>

            {donations.map((d) => (

              <tr
                key={d.id}
                style={{
                  transition: "0.3s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "#f1f8e9";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "white";
                }}
              >

                <td style={td}>{d.id}</td>

                <td style={td}>
                  {d.foodName}
                </td>

                <td style={td}>
                  {d.quantity}
                </td>

                <td style={td}>
                  <span
                    style={{
                      background:
                        d.status ===
                        "DELIVERED"
                          ? "#4caf50"
                          : "#ff9800",
                      color: "white",
                      padding:
                        "5px 12px",
                      borderRadius:
                        "20px"
                    }}
                  >
                    {d.status}
                  </span>
                </td>

                <td style={td}>
                  {d.volunteerName ||
                    "Not Assigned"}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

const statCard = {
  background: "white",
  minWidth: "220px",
  padding: "25px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.1)"
};

const inputStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "15px"
};

const submitBtn = {
  marginTop: "25px",
  background:
    "linear-gradient(135deg,#2e7d32,#4caf50)",
  color: "white",
  border: "none",
  padding: "15px 30px",
  borderRadius: "30px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
  transition: "0.3s"
};

const th = {
  padding: "15px"
};

const td = {
  padding: "15px",
  textAlign: "center",
  borderBottom:
    "1px solid #eee"
};

export default DonateFood;