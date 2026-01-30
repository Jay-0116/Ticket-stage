import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";

function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = localStorage.getItem("role"); // Admin / Agent / Customer

  // 🔹 Dummy data (backend illa, so apiService remove)
  useEffect(() => {
    try {
      const dummyTickets = [
        { id: 1, title: "Login Issue", status: "Open" },
        { id: 2, title: "Page not loading", status: "In Progress" },
        { id: 3, title: "Password reset", status: "Closed" }
      ];

      setTickets(dummyTickets);
    } catch (err) {
      setError("Failed to fetch tickets");
    } finally {
      setLoading(false);
    }
  }, []);

  // 🔐 Role based restriction
  if (role === "Customer") {
    return (
      <div>
        <Header />
        <h3 style={{ textAlign: "center", marginTop: "40px" }}>
          Access Denied
        </h3>
      </div>
    );
  }

  return (
    <div>
      <Header />

      <div style={{ padding: "20px" }}>
        <h2>Tickets List</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table border="1" cellPadding="10" width="100%">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.title}</td>
                  <td>{ticket.status}</td>
                  <td>
                    <Link to={`/tickets/${ticket.id}`}>View</Link>
                    {role !== "Customer" && (
                      <>
                        {" "}
                        | <Link to={`/tickets/${ticket.id}`}>Edit</Link>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TicketList;