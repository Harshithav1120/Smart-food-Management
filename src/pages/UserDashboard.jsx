import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function UserDashboard() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [showProfile, setShowProfile] =
    useState(false);

  const [stats, setStats] = useState({
    totalDonations: 0,
    foodRequests: 0,
    marketplaceListings: 0,
    emergencyAlerts: 0
  });

  useEffect(() => {

    axios
      .get(
        "http://localhost:8081/api/dashboard/stats"
      )
      .then((res) => {

        setStats({
          totalDonations:
            res.data.totalDonations || 0,

          foodRequests:
            res.data.foodRequests || 0,

          marketplaceListings:
            res.data.marketplaceListings || 0,

          emergencyAlerts:
            res.data.emergencyAlerts || 0
        });

      })
      .catch((err) => {
        console.error(err);
      });

  }, []);

  const logout = () => {

    localStorage.clear();

    navigate("/login");

  };

  const sliderSettings = {

    dots: true,

    infinite: true,

    speed: 1000,

    slidesToShow: 1,

    slidesToScroll: 1,

    autoplay: true,

    autoplaySpeed: 5000,

    arrows: false

  };

  return (

    <div
      style={{
        background: "#f7faf8",
        minHeight: "100vh"
      }}
    >

      {/* NAVBAR */}

      <nav
        style={{
          background: "#ffffff",
          height: "80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
          boxShadow:
            "0 2px 15px rgba(0,0,0,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 1000
        }}
      >

        <h2
          style={{
            color: "#2e7d32",
            cursor: "pointer"
          }}
        >
          🍱 Smart Food
        </h2>

        <div
          style={{
            display: "flex",
            gap: "30px",
            fontWeight: "600"
          }}
        >

          <span
            style={{ cursor: "pointer" }}
            onClick={() =>
              navigate("/donate-food")
            }
          >
            Donate Food
          </span>

          <span
            style={{ cursor: "pointer" }}
            onClick={() =>
              navigate("/need-food")
            }
          >
            Need Food
          </span>

          <span
            style={{ cursor: "pointer" }}
            onClick={() =>
              navigate("/marketplace")
            }
          >
            Marketplace
          </span>

          <span
            style={{ cursor: "pointer" }}
            onClick={() =>
              navigate("/emergency")
            }
          >
            Emergency
          </span>

        </div>

        {/* PROFILE */}

        <div
          style={{
            position: "relative"
          }}
        >

          <button
            onClick={() =>
              setShowProfile(
                !showProfile
              )
            }
            style={{
              border: "none",
              background: "#e8f5e9",
              padding:
                "10px 18px",
              borderRadius:
                "25px",
              cursor: "pointer",
              fontWeight:
                "bold"
            }}
          >
            👤 {user?.name}
          </button>

          {showProfile && (

            <div
              style={{
                position:
                  "absolute",
                right: 0,
                top: "55px",
                background:
                  "white",
                width: "220px",
                borderRadius:
                  "10px",
                boxShadow:
                  "0 5px 20px rgba(0,0,0,0.15)"
              }}
            >

              <div
                style={{
                  padding:
                    "15px",
                  cursor:
                    "pointer"
                }}
              >
                My Donations
              </div>

              <div
                style={{
                  padding:
                    "15px",
                  cursor:
                    "pointer"
                }}
              >
                My Requests
              </div>

              <div
                style={{
                  padding:
                    "15px",
                  cursor:
                    "pointer",
                  color:
                    "red"
                }}
                onClick={logout}
              >
                Logout
              </div>

            </div>

          )}

        </div>

      </nav>

      {/* HERO SLIDER */}

      <Slider {...sliderSettings}>

        {/* SLIDE 1 */}

        <div>

          <div
            style={{
              height: "650px",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c')",
              backgroundSize:
                "cover",
              backgroundPosition:
                "center"
            }}
          >

            <div
              style={{
                height: "100%",
                background:
                  "rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection:
                  "column",
                justifyContent:
                  "center",
                alignItems:
                  "center",
                color:
                  "white",
                textAlign:
                  "center"
              }}
            >

              <h1
                style={{
                  fontSize:
                    "70px",
                  marginBottom:
                    "10px"
                }}
              >
                Fight Hunger
              </h1>

              <h2>
                Donate Food Today
              </h2>

              <p>
                Every meal can
                change a life.
              </p>

              <button
                onClick={() =>
                  navigate(
                    "/donate-food"
                  )
                }
                style={{
                  marginTop:
                    "20px",
                  padding:
                    "15px 35px",
                  border:
                    "none",
                  borderRadius:
                    "30px",
                  background:
                    "#4caf50",
                  color:
                    "white",
                  fontSize:
                    "18px",
                  cursor:
                    "pointer"
                }}
              >
                Donate Now
              </button>

            </div>

          </div>

        </div>
                {/* SLIDE 2 */}

        <div>

          <div
            style={{
              height: "650px",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1593113630400-ea4288922497')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >

            <div
              style={{
                height: "100%",
                background:
                  "rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "white"
              }}
            >

              <h1
                style={{
                  fontSize: "70px"
                }}
              >
                Need Food?
              </h1>

              <h2>
                We Are Here To Help
              </h2>

              <button
                onClick={() =>
                  navigate("/need-food")
                }
                style={{
                  marginTop: "20px",
                  padding: "15px 35px",
                  background: "#2196F3",
                  border: "none",
                  borderRadius: "30px",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Request Food
              </button>

            </div>

          </div>

        </div>

        {/* SLIDE 3 */}

        <div>

          <div
            style={{
              height: "650px",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1542838132-92c53300491e')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >

            <div
              style={{
                height: "100%",
                background:
                  "rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "white"
              }}
            >

              <h1
                style={{
                  fontSize: "70px"
                }}
              >
                Marketplace
              </h1>

              <h2>
                Share Surplus Food
              </h2>

              <button
                onClick={() =>
                  navigate("/marketplace")
                }
                style={{
                  marginTop: "20px",
                  padding: "15px 35px",
                  background: "#ff9800",
                  border: "none",
                  borderRadius: "30px",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Explore Marketplace
              </button>

            </div>

          </div>

        </div>

        {/* SLIDE 4 */}

        <div>

          <div
            style={{
              height: "650px",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >

            <div
              style={{
                height: "100%",
                background:
                  "rgba(0,0,0,0.55)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "white"
              }}
            >

              <h1
                style={{
                  fontSize: "70px"
                }}
              >
                Emergency Help
              </h1>

              <h2>
                Urgent Food Support
              </h2>

              <button
                onClick={() =>
                  navigate("/emergency")
                }
                style={{
                  marginTop: "20px",
                  padding: "15px 35px",
                  background: "#f44336",
                  border: "none",
                  borderRadius: "30px",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Get Help
              </button>

            </div>

          </div>

        </div>

      </Slider>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "80px 60px",
    background: "#f7faf7"
  }}
>

  <div style={{ width: "50%" }}>

    <p
      style={{
        color: "#2e7d32",
        fontWeight: "bold",
        fontSize: "20px"
      }}
    >
      OUR IMPACT
    </p>

    <h1
      style={{
        fontSize: "70px",
        color: "#17352b",
        lineHeight: "1.1"
      }}
    >
      Fighting Hunger
      <br />
      One Meal At A Time
    </h1>

    <p
      style={{
        fontSize: "20px",
        color: "#666",
        marginTop: "20px"
      }}
    >
      Connecting donors,
      volunteers and families
      through one unified platform.
    </p>

    <div
      style={{
        display: "flex",
        gap: "40px",
        marginTop: "40px"
      }}
    >

      <div>
        <h1 style={{ color:"#2e7d32" }}>
          12,450+
        </h1>
        <p>Meals Donated</p>
      </div>

      <div>
        <h1 style={{ color:"#2e7d32" }}>
          2,350+
        </h1>
        <p>Families Helped</p>
      </div>

      <div>
        <h1 style={{ color:"#2e7d32" }}>
          850+
        </h1>
        <p>Volunteers</p>
      </div>

    </div>

  </div>

  <div
  style={{
    width: "45%",
    position: "relative"
  }}
>

  <img
    src="https://images.unsplash.com/photo-1593113598332-cd59a93f7e96"
    alt=""
    style={{
      width: "100%",
      borderRadius: "30px",
      boxShadow:
        "0 15px 30px rgba(0,0,0,0.15)"
    }}
  />

  <div
    style={{
      position: "absolute",
      bottom: "30px",
      right: "30px",
      background:
        "linear-gradient(135deg,#ff3d3d,#ff1744)",
      color: "white",
      padding: "25px",
      borderRadius: "20px",
      width: "280px",
      boxShadow:
        "0 10px 25px rgba(0,0,0,0.25)"
    }}
  >

    <h3>
      🚨 Emergency Food
    </h3>

    <p>
      Need urgent food support?
    </p>

    <button
      onClick={() =>
        navigate("/emergency")
      }
      style={{
        background: "white",
        color: "#ff1744",
        border: "none",
        padding: "10px 20px",
        borderRadius: "25px",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      Get Help Now
    </button>

  </div>

</div>

</div>


          {/* OUR SERVICES */}

{/* HOW YOU CAN HELP */}

<div
  style={{
    padding: "100px 60px",
    background: "#ffffff"
  }}
>

  <p
    style={{
      color: "#2e7d32",
      fontWeight: "bold",
      fontSize: "18px"
    }}
  >
    HOW YOU CAN HELP
  </p>

  <h1
    style={{
      fontSize: "55px",
      color: "#1b3b2f",
      marginBottom: "50px"
    }}
  >
    Our Services
  </h1>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(280px,1fr))",
      gap: "30px"
    }}
  >

    {/* DONATE FOOD */}

    <div
      style={newCard}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
      }}
    >

      <img
        src="https://images.unsplash.com/photo-1593113598332-cd59a93f7e96"
        alt=""
        style={newImage}
      />

      <div style={{ padding: "25px" }}>

        <div
          style={{
            width: "60px",
            height: "60px",
            background: "#2e7d32",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "28px",
            marginTop: "-55px",
            marginBottom: "15px"
          }}
        >
          🍱
        </div>

        <h2>Donate Food</h2>

        <p>
          Share surplus food and
          reduce food waste.
        </p>

        <button
          style={greenBtn}
          onClick={() =>
            navigate("/donate-food")
          }
        >
          Donate Now →
        </button>

      </div>

    </div>

    {/* NEED FOOD */}

    <div
      style={newCard}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
      }}
    >

      <img
        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c"
        alt=""
        style={newImage}
      />

      <div style={{ padding: "25px" }}>

        <div
          style={{
            width: "60px",
            height: "60px",
            background: "#4285F4",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "28px",
            marginTop: "-55px",
            marginBottom: "15px"
          }}
        >
          ❤️
        </div>

        <h2>Need Food</h2>

        <p>
          Request food assistance
          quickly and easily.
        </p>

        <button
          style={blueBtn}
          onClick={() =>
            navigate("/need-food")
          }
        >
          Request Food →
        </button>

      </div>

    </div>

    {/* MARKETPLACE */}

    <div
      style={newCard}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
      }}
    >

      <img
        src="https://images.unsplash.com/photo-1542838132-92c53300491e"
        alt=""
        style={newImage}
      />

      <div style={{ padding: "25px" }}>

        <div
          style={{
            width: "60px",
            height: "60px",
            background: "#ff9800",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "28px",
            marginTop: "-55px",
            marginBottom: "15px"
          }}
        >
          🏪
        </div>

        <h2>Marketplace</h2>

        <p>
          Find surplus food
          available near you.
        </p>

        <button
          style={orangeBtn}
          onClick={() =>
            navigate("/marketplace")
          }
        >
          Explore →
        </button>

      </div>

    </div>

    {/* EMERGENCY */}

    <div
      style={newCard}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
      }}
    >

      <img
        src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846"
        alt=""
        style={newImage}
      />

      <div style={{ padding: "25px" }}>

        <div
          style={{
            width: "60px",
            height: "60px",
            background: "#ff1744",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "28px",
            marginTop: "-55px",
            marginBottom: "15px"
          }}
        >
          🚨
        </div>

        <h2>Emergency Help</h2>

        <p>
          Get urgent food support
          immediately.
        </p>

        <button
          style={redBtn}
          onClick={() =>
            navigate("/emergency")
          }
        >
          Get Help →
        </button>

      </div>

    </div>

  </div>

</div>
      {/* IMPACT SECTION */}

      {/* IMPACT */}


      {/* LIVE STATISTICS */}

      <div
        style={{
          padding: "70px 40px",
          background: "#ffffff"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#2e7d32"
          }}
        >
          Our Impact
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px"
          }}
        >

          <div style={statCard}>
            <h1>🍱</h1>
            <h1>
              <CountUp
                end={stats.totalDonations}
                duration={3}
              />
            </h1>
            <p>Total Donations</p>
          </div>

          <div style={statCard}>
            <h1>🛒</h1>
            <h1>
              <CountUp
                end={stats.foodRequests}
                duration={3}
              />
            </h1>
            <p>Food Requests</p>
          </div>

          <div style={statCard}>
            <h1>🏪</h1>
            <h1>
              <CountUp
                end={stats.marketplaceListings}
                duration={3}
              />
            </h1>
            <p>Marketplace Listings</p>
          </div>

          <div style={statCard}>
            <h1>🚨</h1>
            <h1>
              <CountUp
                end={stats.emergencyAlerts}
                duration={3}
              />
            </h1>
            <p>Emergency Alerts</p>
          </div>

        </div>

      </div>

            {/* SUCCESS STORIES */}

      <div
        style={{
          padding: "80px 40px",
          background: "#ffffff"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "50px"
          }}
        >
          Success Stories
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
            gap: "25px"
          }}
        >

          <div style={storyCard}>
            <h2>🍱 500 Meals Saved</h2>

            <p>
              Excess food from restaurants
              was distributed to families
              in need.
            </p>
          </div>

          <div style={storyCard}>
            <h2>👨‍👩‍👧‍👦 120 Families Helped</h2>

            <p>
              Families received food support
              through volunteers and donors.
            </p>
          </div>

          <div style={storyCard}>
            <h2>🚚 Fast Deliveries</h2>

            <p>
              Volunteers completed
              hundreds of successful
              food deliveries.
            </p>
          </div>

        </div>

      </div>

      {/* TESTIMONIALS */}

     {/* TESTIMONIAL */}

<div
  style={{
    padding: "80px 50px",
    background: "#f5f5f5"
  }}
>

  <div
    style={{
      display: "flex",
      background: "white",
      borderRadius: "30px",
      overflow: "hidden",
      boxShadow:
        "0 15px 30px rgba(0,0,0,0.1)"
    }}
  >

    <div
      style={{
        flex: 1,
        padding: "60px"
      }}
    >

      <p
        style={{
          color: "#2e7d32",
          fontWeight: "bold"
        }}
      >
        Testimonials
      </p>

      <h1
        style={{
          fontSize: "55px",
          color: "#1b3b2f"
        }}
      >
        What People Say About
        Our Organization
      </h1>

      <p
        style={{
          color: "#666",
          fontSize: "18px"
        }}
      >
        Smart Food Management
        helped our family receive
        food during difficult times.
      </p>

      <h3>Priya K</h3>

      <p>Food Recipient</p>

    </div>

    <div style={{ flex: 1 }}>

      <img
        src="https://images.unsplash.com/photo-1517841905240-472988babdf9"
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }}
      />

    </div>

  </div>

</div>

      {/* TOP VOLUNTEERS */}

      <div
        style={{
          padding: "80px 40px",
          background: "#ffffff"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px"
          }}
        >
          Top Volunteers
        </h1>

        <div style={leaderBoard}>

          <div style={leaderItem}>
            🥇 JK - 35 Deliveries
          </div>

          <div style={leaderItem}>
            🥈 Kumar - 28 Deliveries
          </div>

          <div style={leaderItem}>
            🥉 Arun - 20 Deliveries
          </div>

        </div>

      </div>

      {/* CALL TO ACTION */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#2e7d32,#4caf50)",
          color: "white",
          textAlign: "center",
          padding: "100px 20px"
        }}
      >

        <h1>
          Join The Fight Against Hunger
        </h1>

        <p
          style={{
            fontSize: "20px"
          }}
        >
          Every contribution matters.
        </p>

        <button
          onClick={() =>
            navigate("/donate-food")
          }
          style={{
            padding: "15px 35px",
            marginTop: "20px",
            background: "white",
            color: "#2e7d32",
            border: "none",
            borderRadius: "30px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Donate Now
        </button>

      </div>

      {/* FOOTER */}

      <footer
        style={{
          background: "#0f3d2e",
          color: "white",
          padding: "50px"
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "30px"
          }}
        >

          <div>

            <h2>
              🍱 Smart Food Management
            </h2>

            <p>
              Reducing Food Waste
              & Feeding Communities
            </p>

          </div>

          <div>

            <h3>Quick Links</h3>

            <p>Donate Food</p>
            <p>Need Food</p>
            <p>Marketplace</p>
            <p>Emergency</p>

          </div>

          <div>

            <h3>Contact</h3>

            <p>📞 +91 9876543210</p>

            <p>
              📧 support@smartfood.org
            </p>

            <p>
              📍 Coimbatore,
              Tamil Nadu
            </p>

          </div>

        </div>

      </footer>

    </div>

  );

}

/* STYLES */
// const newCard = {
//   background: "white",
//   borderRadius: "25px",
//   overflow: "hidden",
//   boxShadow:
//     "0 15px 30px rgba(0,0,0,0.1)",
//   transition: "0.3s"
// };

// const newImage = {
//   width: "100%",
//   height: "250px",
//   objectFit: "cover"
// };

// const newBtn = {
//   background: "#2e7d32",
//   color: "white",
//   border: "none",
//   padding: "12px 25px",
//   borderRadius: "25px",
//   cursor: "pointer"
// };
const statCard = {
  background: "#ffffff",
  padding: "30px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.1)"
};


const greenBtn = {
  background: "#2e7d32",
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "30px",
  cursor: "pointer"
};

const blueBtn = {
  background: "#4285F4",
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "30px",
  cursor: "pointer"
};

const orangeBtn = {
  background: "#ff9800",
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "30px",
  cursor: "pointer"
};

const redBtn = {
  background: "#ff1744",
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "30px",
  cursor: "pointer"
};

const newCard = {
  background: "#fff",
  borderRadius: "25px",
  overflow: "hidden",
  boxShadow:
    "0 15px 30px rgba(0,0,0,0.1)",
  transition: "0.4s",
  cursor: "pointer"
};

const newImage = {
  width: "100%",
  height: "220px",
  objectFit: "cover"
};

const storyCard = {
  background: "#f8f9fa",
  padding: "25px",
  borderRadius: "15px",
  boxShadow:
    "0 5px 15px rgba(0,0,0,0.08)"
};



const leaderBoard = {
  maxWidth: "700px",
  margin: "0 auto"
};

const leaderItem = {
  background: "#f5f5f5",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "12px",
  fontSize: "18px",
  fontWeight: "bold"
};

export default UserDashboard;