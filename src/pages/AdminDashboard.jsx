import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function AdminDashboard() {

  const [stats, setStats] = useState({});
  const [donations, setDonations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [foodRequests, setFoodRequests] = useState([]);
  const chartData = [
  {
    name: "Donations",
    count: stats.totalDonations || 0
  },
  {
    name: "Food Requests",
    count: stats.foodRequests || 0
  },
  {
    name: "Emergency",
    count: stats.emergencyAlerts || 0
  },
  {
    name: "Marketplace",
    count: stats.marketplaceListings || 0
  }
];
const [marketplaceFoods, setMarketplaceFoods] = useState([]);

useEffect(() => {
  loadDashboard();
  loadDonations();
  loadVolunteers();
  loadFoodRequests();
  loadAlerts();
  loadMarketplaceFoods();
}, []);

const [volunteers, setVolunteers] = useState([]);
const [selectedVolunteer, setSelectedVolunteer] = useState({});
  const loadDashboard = () => {
    axios
      .get("http://localhost:8081/api/dashboard/stats")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const loadDonations = () => {
    axios
      .get("http://localhost:8081/api/donations")
      .then((res) => {
        setDonations(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const loadVolunteers = () => {
  axios
    .get("http://localhost:8081/api/admin/volunteers")
    .then((res) => {
      setVolunteers(res.data);
    })
    .catch((err) => {
      console.error(err);
    });
};

  const approveDonation = async (id) => {
    try {

      await axios.put(
        `http://localhost:8081/api/admin/donations/${id}/approve`
      );

      alert("Donation Approved");

      loadDonations();
      loadDashboard();

    } catch (error) {
      console.error(error);
      alert("Approval Failed");
    }
  };

  const rejectDonation = async (id) => {
    try {

      await axios.put(
        `http://localhost:8081/api/admin/donations/${id}/reject`
      );

      alert("Donation Rejected");

      loadDonations();
      loadDashboard();

    } catch (error) {
      console.error(error);
      alert("Reject Failed");
    }
  };
const assignVolunteer = async (id) => {

  if (!selectedVolunteer.id) {
    alert("Please select a volunteer");
    return;
  }

  try {

    await axios.put(
      `http://localhost:8081/api/admin/donations/${id}/assign`,
      {
        volunteerId: selectedVolunteer.id,
        volunteerName: selectedVolunteer.name
      }
    );

    alert("Volunteer Assigned");

    loadDonations();
    loadDashboard();

  } catch (error) {
    console.error(error);
    alert("Assignment Failed");
  }
};
const loadAlerts = () => {

  axios
    .get("http://localhost:8081/api/emergency")
    .then((res) => {
      setAlerts(res.data);
    })
    .catch((err) => {
      console.error(err);
    });
};
const processAlert = async (id) => {

  try {

    await axios.put(
      `http://localhost:8081/api/admin/alerts/${id}/process`
    );

    alert("Alert In Progress");

    loadAlerts();

  } catch (error) {

    console.error(error);

    alert("Failed");
  }
};
const resolveAlert = async (id) => {

  try {

    await axios.put(
      `http://localhost:8081/api/admin/alerts/${id}/resolve`
    );

    alert("Alert Resolved");

    loadAlerts();

  } catch (error) {

    console.error(error);

    alert("Failed");
  }
};
const loadFoodRequests = () => {
  axios
    .get("http://localhost:8081/api/food-requests")
    .then((res) => {
      setFoodRequests(res.data);
    })
    .catch((err) => {
      console.error(err);
    });
};
const loadMarketplaceFoods = () => {

  axios
    .get("http://localhost:8081/api/marketplace")
    .then((res) => {
      setMarketplaceFoods(res.data);
    })
    .catch((err) => {
      console.error(err);
    });
};
const approveFoodRequest = async (id) => {
  try {

    await axios.put(
      `http://localhost:8081/api/food-requests/${id}/approve`
    );

    alert("Food Request Approved");

    loadFoodRequests();

  } catch (error) {
    console.error(error);
  }
};
const rejectFoodRequest = async (id) => {
  try {

    await axios.put(
      `http://localhost:8081/api/food-requests/${id}/reject`
    );

    alert("Food Request Rejected");

    loadFoodRequests();

  } catch (error) {
    console.error(error);
  }
};
const assignVolunteerToFoodRequest = async (id) => {

  if (!selectedVolunteer.id) {
    alert("Select Volunteer");
    return;
  }

  try {

    await axios.put(
      `http://localhost:8081/api/food-requests/${id}/assign`,
      {
        volunteerId: selectedVolunteer.id,
        volunteerName: selectedVolunteer.name
      }
    );

    alert("Volunteer Assigned");

    loadFoodRequests();

  } catch (error) {
    console.error(error);
  }
};
const approveMarketplaceFood = async (id) => {

  try {

    await axios.put(
      `http://localhost:8081/api/admin/marketplace/${id}/approve`
    );

    alert("Marketplace Food Approved");

    loadMarketplaceFoods();

  } catch (error) {

    console.error(error);

    alert("Approval Failed");
  }
};
 
 

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>Total Users</h3>
          <h2>{stats.totalUsers}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Total Donations</h3>
          <h2>{stats.totalDonations}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Pending Donations</h3>
          <h2>{stats.pendingDonations}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Approved Donations</h3>
          <h2>{stats.approvedDonations}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Rejected Donations</h3>
          <h2>{stats.rejectedDonations}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Emergency Alerts</h3>
          <h2>{stats.emergencyAlerts}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Marketplace Listings</h3>
          <h2>{stats.marketplaceListings}</h2>
        </div>
<div style={cardStyle}>
  <h3>Food Requests</h3>
  <h2>{stats.foodRequests}</h2>
</div>
        <div style={cardStyle}>
          <h3>Tracking Records</h3>
          <h2>{stats.trackingRecords}</h2>
        </div>
      </div>
      <div
  style={{
    background: "#fff",
    padding: "20px",
    marginTop: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }}
>
  <h2>System Analytics</h2>

  <ResponsiveContainer
    width="100%"
    height={350}
  >
    <BarChart data={chartData}>

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="name" />

      <YAxis />

      <Tooltip />

      <Bar
        dataKey="count"
      />

    </BarChart>
  </ResponsiveContainer>

</div>

      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "30px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Donation Requests</h2>

        <table
          border="1"
          cellPadding="10"
          width="100%"
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Food Name</th>
              <th>Quantity</th>
              <th>Donor</th>
              <th>Status</th>
              <th>Volunteer</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {donations.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.foodName}</td>
                <td>{d.quantity}</td>
                <td>{d.donorName}</td>
                <td>{d.status}</td>

                <td>
                  {d.volunteerName || "Not Assigned"}
                </td>

                <td>

                  {d.status === "PENDING" && (
                    <>
                      <button
                        onClick={() =>
                          approveDonation(d.id)
                        }
                      >
                        Approve
                      </button>

                      {" "}

                      <button
                        onClick={() =>
                          rejectDonation(d.id)
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {d.status === "APPROVED" && (
  <>
    <select
      onChange={(e) =>
        setSelectedVolunteer(
          JSON.parse(e.target.value)
        )
      }
    >
      <option value="">
        Select Volunteer
      </option>

      {volunteers.map((v) => (
        <option
          key={v.id}
          value={JSON.stringify(v)}
        >
          {v.name}
        </option>
      ))}
    </select>

    {" "}

    <button
      onClick={() =>
        assignVolunteer(d.id)
      }
    >
      Assign
    </button>
  </>
)}
                  {d.status === "ASSIGNED" &&
                    "Volunteer Assigned"}

                  {d.status === "PICKED_UP" &&
                    "In Transit"}

                  {d.status === "DELIVERED" &&
                    "Completed"}

                  {d.status === "REJECTED" &&
                    "Rejected"}

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
  style={{
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "30px"
  }}
>
  <h2>Food Assistance Requests</h2>

  <table border="1" width="100%" cellPadding="10">

    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Food</th>
        <th>Quantity</th>
        <th>Status</th>
        <th>Volunteer</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>

      {foodRequests.map((r) => (

        <tr key={r.id}>

          <td>{r.id}</td>

          <td>{r.requesterName}</td>

          <td>{r.foodRequired}</td>

          <td>{r.quantity}</td>

          <td>{r.status}</td>

          <td>
            {r.volunteerName || "Not Assigned"}
          </td>

          <td>

            {r.status === "PENDING" && (
              <>
                <button
                  onClick={() =>
                    approveFoodRequest(r.id)
                  }
                >
                  Approve
                </button>

                {" "}

                <button
                  onClick={() =>
                    rejectFoodRequest(r.id)
                  }
                >
                  Reject
                </button>
              </>
            )}

            {r.status === "APPROVED" && (
              <>
                <select
                  onChange={(e) =>
                    setSelectedVolunteer(
                      JSON.parse(e.target.value)
                    )
                  }
                >
                  <option value="">
                    Select Volunteer
                  </option>

                  {volunteers.map((v) => (
                    <option
                      key={v.id}
                      value={JSON.stringify(v)}
                    >
                      {v.name}
                    </option>
                  ))}
                </select>

                {" "}

                <button
                  onClick={() =>
                    assignVolunteerToFoodRequest(
                      r.id
                    )
                  }
                >
                  Assign
                </button>
              </>
            )}

            {r.status === "ASSIGNED" &&
              "Volunteer Assigned"}

            {r.status === "DELIVERED" &&
              "Completed"}

            {r.status === "REJECTED" &&
              "Rejected"}

          </td>

        </tr>

      ))}

    </tbody>

  </table>
</div>
      <div
  style={{
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "30px"
  }}

>
  <h2>Emergency Requests</h2>

  <table border="1" cellPadding="10" width="100%">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Phone</th>
        <th>Location</th>
        <th>Priority</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>

      {alerts.map((a) => (

        <tr key={a.id}>

          <td>{a.id}</td>

          <td>{a.reporterName}</td>

          <td>{a.phone}</td>

          <td>{a.location}</td>

          <td>{a.priority}</td>

          <td>{a.status}</td>

          <td>

            {a.status === "PENDING" && (
              <button
                onClick={() =>
                  processAlert(a.id)
                }
              >
                Process
              </button>
            )}

            {a.status === "IN_PROGRESS" && (
              <button
                onClick={() =>
                  resolveAlert(a.id)
                }
              >
                Resolve
              </button>
            )}

            {a.status === "RESOLVED" &&
              "Completed"}

          </td>

        </tr>

      ))}

    </tbody>
  </table>
</div><div
  style={{
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "30px"
  }}
>
  <h2>Marketplace Listings</h2>

  <table
    border="1"
    width="100%"
    cellPadding="10"
  >
    <thead>
      <tr>
        <th>ID</th>
        <th>Business</th>
        <th>Food</th>
        <th>Quantity</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>

      {marketplaceFoods.map((food) => (

        <tr key={food.id}>

          <td>{food.id}</td>

          <td>{food.businessName}</td>

          <td>{food.foodName}</td>

          <td>{food.quantity}</td>

          <td>{food.status}</td>

          <td>

            {food.status === "PENDING" && (

              <button
                onClick={() =>
                  approveMarketplaceFood(food.id)
                }
              >
                Approve
              </button>

            )}

            {food.status === "APPROVED" &&
              "Approved"}

            {food.status === "COLLECTED" &&
              "Collected"}

            {food.status === "DISTRIBUTED" &&
              "Distributed"}

          </td>

        </tr>

      ))}

    </tbody>
  </table>
</div>
    </div>
  );
}

const cardStyle = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "200px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

export default AdminDashboard;