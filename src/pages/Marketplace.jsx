import React, { useState, useEffect } from "react";
import axios from "axios";

function Marketplace() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [businessName, setBusinessName] =
    useState("");

  const [businessType, setBusinessType] =
    useState("");

  const [foodName, setFoodName] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [contactNumber, setContactNumber] =
    useState("");

  const [foodType, setFoodType] =
    useState("");

  const [approvedFoods, setApprovedFoods] =
    useState([]);

  useEffect(() => {
    loadApprovedFoods();
  }, []);

  const loadApprovedFoods = () => {

    axios
      .get(
        "http://localhost:8081/api/marketplace/approved"
      )
      .then((res) => {
        setApprovedFoods(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const createMarketplaceFood =
    async () => {

      try {

        await axios.post(
          "http://localhost:8081/api/marketplace",
          {
            businessName,
            businessType,
            foodName,
            quantity,
            address,
            contactNumber,
            foodType
          }
        );

        alert(
          "Marketplace Listing Created"
        );

        setBusinessName("");
        setBusinessType("");
        setFoodName("");
        setQuantity("");
        setAddress("");
        setContactNumber("");
        setFoodType("");

      } catch (error) {

        console.error(error);

        alert(
          "Failed To Create Listing"
        );
      }
    };

  const requestFood = async (food) => {

    try {

      await axios.post(
        "http://localhost:8081/api/food-requests",
        {
          requesterName: user?.name,
          phone:
            user?.phone ||
            "9876543210",
          location:
            food.address,
          foodRequired:
            food.foodName,
          quantity: 1,
          reason:
            "Requested from Marketplace"
        }
      );

      alert(
        "Food Request Submitted Successfully"
      );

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
            "linear-gradient(135deg,#ff9800,#ffb74d)",
          color: "white",
          textAlign: "center",
          padding: "80px 30px"
        }}
      >

        <h1
          style={{
            fontSize: "55px"
          }}
        >
          🏪 Food Marketplace
        </h1>

        <p
          style={{
            fontSize: "20px"
          }}
        >
          Rescue food. Reduce waste.
          Feed communities.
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
          <h1>
            {approvedFoods.length}
          </h1>
          <p>Available Listings</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              approvedFoods.filter(
                f =>
                  f.foodType ===
                  "Veg"
              ).length
            }
          </h1>
          <p>Vegetarian Foods</p>
        </div>

        <div style={statCard}>
          <h1>
            {
              approvedFoods.filter(
                f =>
                  f.foodType ===
                  "Non Veg"
              ).length
            }
          </h1>
          <p>Non-Veg Foods</p>
        </div>

      </div>

      {/* CREATE LISTING */}

      <div
        style={{
          maxWidth: "1000px",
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
            color: "#ff9800"
          }}
        >
          Create Marketplace Listing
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
            placeholder="Business Name"
            value={businessName}
            onChange={(e) =>
              setBusinessName(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Business Type"
            value={businessType}
            onChange={(e) =>
              setBusinessType(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Food Name"
            value={foodName}
            onChange={(e) =>
              setFoodName(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Food Type"
            value={foodType}
            onChange={(e) =>
              setFoodType(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            placeholder="Contact Number"
            value={contactNumber}
            onChange={(e) =>
              setContactNumber(
                e.target.value
              )
            }
            style={inputStyle}
          />

        </div>

        <br />

        <input
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(
              e.target.value
            )
          }
          style={{
            ...inputStyle,
            width: "100%"
          }}
        />

        <button
          onClick={
            createMarketplaceFood
          }
          style={submitBtn}
        >
          Create Listing
        </button>

      </div>

      {/* LISTINGS */}

      <div
        style={{
          maxWidth: "1200px",
          margin: "30px auto"
        }}
      >

        <h2
          style={{
            marginBottom: "20px",
            color: "#ff9800"
          }}
        >
          Available Food Marketplace
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(320px,1fr))",
            gap: "20px"
          }}
        >

          {approvedFoods.map(
            (food) => (

              <div
                key={food.id}
                style={foodCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-8px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";
                }}
              >

                <h2>
                  🏪 {food.businessName}
                </h2>

                <p>
                  🍱 {food.foodName}
                </p>

                <p>
                  📦 Quantity:
                  {" "}
                  {food.quantity}
                </p>

                <p>
                  📍 {food.address}
                </p>

                <p>
                  📞 {food.contactNumber}
                </p>

                <button
                  onClick={() =>
                    requestFood(
                      food
                    )
                  }
                  style={
                    requestBtn
                  }
                >
                  Request Food
                </button>

              </div>

            )
          )}

        </div>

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

const foodCard = {
  background: "white",
  borderRadius: "20px",
  padding: "25px",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.1)",
  transition: "0.3s"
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
    "linear-gradient(135deg,#ff9800,#ffb74d)",
  color: "white",
  border: "none",
  padding: "15px 30px",
  borderRadius: "30px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold"
};

const requestBtn = {
  marginTop: "15px",
  background:
    "linear-gradient(135deg,#1976d2,#42a5f5)",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "25px",
  cursor: "pointer"
};

export default Marketplace;