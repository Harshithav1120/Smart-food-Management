import { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

function VolunteerDashboard() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [donations, setDonations] =
    useState([]);

  const [isOnline, setIsOnline] =
    useState(false);

  useEffect(() => {
    loadDonations();
    // eslint-disable-next-line
  }, []);

  const loadDonations = () => {

    axios
      .get(
        `http://localhost:8081/api/volunteer/${user.id}/donations`
      )
      .then((res) => {
        setDonations(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  };

  const makeActive = async () => {

    try {

      await axios.put(
        `http://localhost:8081/api/volunteer/${user.id}/active`
      );

      setIsOnline(true);

      alert("You are now ONLINE");

    } catch (error) {

      console.error(error);

    }

  };

  const makeOffline = async () => {

    try {

      await axios.put(
        `http://localhost:8081/api/volunteer/${user.id}/offline`
      );

      setIsOnline(false);

      alert("You are now OFFLINE");

    } catch (error) {

      console.error(error);

    }

  };

  const pickupDonation = async (id) => {

    try {

      await axios.put(
        `http://localhost:8081/api/volunteer/donations/${id}/pickup`
      );

      loadDonations();

    } catch (error) {

      console.error(error);

    }

  };

  const deliverDonation = async (id) => {

    try {

      await axios.put(
        `http://localhost:8081/api/volunteer/donations/${id}/deliver`
      );

      loadDonations();

    } catch (error) {

      console.error(error);

    }

  };

  return (
    <div
  style={{
    minHeight: "100vh",
    background:
      "linear-gradient(to right,#eef2f3,#ffffff)",
    padding: "30px"
  }}
>

  {/* HERO SECTION */}

  <div
    style={{
      background:
        "linear-gradient(135deg,#11998e,#38ef7d)",
      padding: "35px",
      borderRadius: "25px",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      boxShadow:
        "0 15px 35px rgba(0,0,0,0.15)",
      marginBottom: "30px"
    }}
  >

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px"
      }}
    >

      <img
        src={`https://ui-avatars.com/api/?name=${user?.name}&background=ffffff&color=11998e&size=128`}
        alt=""
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          border: "4px solid white"
        }}
      />

      <div>

        <h1>
          Welcome {user?.name}
        </h1>

        <p>
          {user?.email}
        </p>

        <p>
          🚚 Food Rescue Volunteer
        </p>

      </div>

    </div>

    <div>

      <h3>
        Availability Status
      </h3>

      <div
        onClick={() => {

          if (isOnline) {

            makeOffline();

          } else {

            makeActive();

          }

        }}
        style={{
          width: "75px",
          height: "35px",
          borderRadius: "50px",
          background:
            isOnline
              ? "#1b5e20"
              : "#bdbdbd",
          position: "relative",
          cursor: "pointer"
        }}
      >

        <div
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: "white",
            position: "absolute",
            top: "2px",
            left:
              isOnline
                ? "42px"
                : "3px",
            transition: "0.3s"
          }}
        />

      </div>

      <p
        style={{
          marginTop: "10px",
          fontWeight: "bold"
        }}
      >
        {isOnline
          ? "🟢 ONLINE"
          : "🔴 OFFLINE"}
      </p>

    </div>

  </div>

  {/* STATS */}

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(220px,1fr))",
      gap: "20px",
      marginBottom: "30px"
    }}
  >

    <div style={statCard}>
      <h1>
        {donations.length}
      </h1>
      <p>
        Assigned Donations
      </p>
    </div>

    <div style={statCard}>
      <h1>
        {
          donations.filter(
            d =>
              d.status ===
              "PICKED_UP"
          ).length
        }
      </h1>

      <p>
        Picked Up
      </p>
    </div>

    <div style={statCard}>
      <h1>
        {
          donations.filter(
            d =>
              d.status ===
              "DELIVERED"
          ).length
        }
      </h1>

      <p>
        Delivered
      </p>
    </div>

    <div style={statCard}>
      <h1>
        ⭐ 4.9
      </h1>

      <p>
        Volunteer Rating
      </p>
    </div>

  </div>

  <h2
    style={{
      marginBottom: "20px"
    }}
  >
    Assigned Donations
  </h2>

  <div
    style={{
      display: "grid",
      gap: "20px"
    }}
  ></div>
  {donations.length === 0 ? (

  <div
    style={{
      background: "white",
      padding: "30px",
      borderRadius: "20px",
      textAlign: "center",
      boxShadow:
        "0 10px 25px rgba(0,0,0,0.08)"
    }}
  >
    No Donations Assigned
  </div>

) : (

  donations.map((d) => (

    <div
      key={d.id}
      style={{
        background: "white",
        borderRadius: "20px",
        padding: "20px",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px"
      }}
    >

      <div>

        <h3>
          🍱 {d.foodName}
        </h3>

        <p>
          Quantity: {d.quantity}
        </p>

        <p>
          Donor: {d.donorName}
        </p>

        <p>
          📍 {d.pickupAddress}
        </p>

        <p>
          📞 {d.donorPhone}
        </p>

      </div>

      <div>

        <QRCodeCanvas
          value={`Donation ID:${d.id}`}
          size={90}
        />

      </div>

      <div>

        {d.status === "ASSIGNED" && (

          <button
            onClick={() =>
              pickupDonation(d.id)
            }
            style={actionBtn}
          >
            Pick Up
          </button>

        )}

        {d.status === "PICKED_UP" && (

          <button
            onClick={() =>
              deliverDonation(d.id)
            }
            style={deliverBtn}
          >
            Deliver
          </button>

        )}

        {d.status === "DELIVERED" && (

          <div
            style={{
              color: "#4caf50",
              fontWeight: "bold"
            }}
          >
            ✔ Completed
          </div>

        )}

        <br />

        <button
          onClick={() =>
            window.open(
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                d.pickupAddress
              )}`
            )
          }
          style={mapBtn}
        >
          Navigate
        </button>

      </div>

    </div>

  ))

)}

  </div>



  );
}

const statCard = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.08)"
};

const actionBtn = {
  background: "#ff9800",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  marginBottom: "10px"
};

const deliverBtn = {
  background: "#4caf50",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  marginBottom: "10px"
};

const mapBtn = {
  background: "#2196F3",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default VolunteerDashboard;