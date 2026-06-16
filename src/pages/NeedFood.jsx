import React, { useState, useEffect } from "react";
import axios from "axios";

function NeedFood() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [requesterName, setRequesterName] =
    useState(user?.name || "");

  const [requestPhone, setRequestPhone] =
    useState("");

  const [requestLocation, setRequestLocation] =
    useState("");

  const [foodRequired, setFoodRequired] =
    useState("");

  const [requestQuantity, setRequestQuantity] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [myRequests, setMyRequests] =
    useState([]);

  useEffect(() => {
    loadMyRequests();
    // eslint-disable-next-line
  }, []);

  const loadMyRequests = () => {

    axios
      .get(
        "http://localhost:8081/api/food-requests"
      )
      .then((res) => {

        const userRequests =
          res.data.filter(
            (r) =>
              r.requesterName === user?.name
          );

        setMyRequests(userRequests);

      })
      .catch((err) => {
        console.error(err);
      });
  };

  const submitFoodRequest = async () => {

    try {

      await axios.post(
        "http://localhost:8081/api/food-requests",
        {
          requesterName,
          phone: requestPhone,
          location: requestLocation,
          foodRequired,
          quantity: requestQuantity,
          reason
        }
      );

      alert(
        "Food Request Submitted Successfully"
      );

      setRequestPhone("");
      setRequestLocation("");
      setFoodRequired("");
      setRequestQuantity("");
      setReason("");

      loadMyRequests();

    } catch (error) {

      console.error(error);

      alert("Request Failed");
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
            "linear-gradient(135deg,#1976d2,#42a5f5)",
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
          🛒 Need Food Assistance
        </h1>

        <p
          style={{
            fontSize: "20px"
          }}
        >
          Request food support for you
          and your family.
        </p>

      </div>

      {/* STATS */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "-40px"
        }}
      >

        <div style={statCard}>
          <h1>{myRequests.length}</h1>
          <p>Total Requests</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              myRequests.filter(
                (r) =>
                  r.status === "APPROVED"
              ).length
            }
          </h1>
          <p>Approved</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              myRequests.filter(
                (r) =>
                  r.status === "DELIVERED"
              ).length
            }
          </h1>
          <p>Delivered</p>
        </div>

      </div>

      {/* REQUEST FORM */}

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
            color: "#1976d2",
            marginBottom: "25px"
          }}
        >
          Food Assistance Form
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
            value={requesterName}
            onChange={(e) =>
              setRequesterName(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Phone Number"
            value={requestPhone}
            onChange={(e) =>
              setRequestPhone(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Location"
            value={requestLocation}
            onChange={(e) =>
              setRequestLocation(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Food Required"
            value={foodRequired}
            onChange={(e) =>
              setFoodRequired(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Quantity"
            value={requestQuantity}
            onChange={(e) =>
              setRequestQuantity(
                e.target.value
              )
            }
            style={inputStyle}
          />

        </div>

        <br />

        <textarea
          placeholder="Reason for Request"
          value={reason}
          onChange={(e) =>
            setReason(
              e.target.value
            )
          }
          rows="5"
          style={{
            ...inputStyle,
            width: "100%",
            resize: "none"
          }}
        />

        <button
          onClick={submitFoodRequest}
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
          Submit Request
        </button>

      </div>

      {/* REQUEST HISTORY */}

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
            color: "#1976d2",
            marginBottom: "20px"
          }}
        >
          My Food Requests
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
                  "#1976d2",
                color: "white"
              }}
            >
              <th style={th}>ID</th>
              <th style={th}>Food</th>
              <th style={th}>Location</th>
              <th style={th}>Status</th>
              <th style={th}>Volunteer</th>
            </tr>

          </thead>

          <tbody>

            {myRequests.map((r) => (

              <tr
                key={r.id}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "#e3f2fd";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "white";
                }}
              >

                <td style={td}>{r.id}</td>

                <td style={td}>
                  {r.foodRequired}
                </td>

                <td style={td}>
                  {r.location}
                </td>

                <td style={td}>

                  <span
                    style={{
                      background:
                        r.status === "DELIVERED"
                          ? "#4caf50"
                          : r.status ===
                            "APPROVED"
                          ? "#2196f3"
                          : "#ff9800",
                      color: "white",
                      padding:
                        "5px 12px",
                      borderRadius:
                        "20px"
                    }}
                  >
                    {r.status}
                  </span>

                </td>

                <td style={td}>
                  {r.volunteerName ||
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
    "linear-gradient(135deg,#1976d2,#42a5f5)",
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

export default NeedFood;