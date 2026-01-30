import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { tickets } from "../../data/tickets";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // Admin / Agent / Customer

  const [ticket, setTicket] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Load ticket from dummy data
  useEffect(() => {
    try {
      const foundTicket = tickets.find(
        (t) => t.id === parseInt(id)
      );

      if (!foundTicket) {
        throw new Error("Ticket not found");
      }

      setTicket(foundTicket);
    } catch (err) {
      setError("Ticket not found");
    } finally {
      setLoading(false);
    }
  }, [id]);

  // 🔹 Status change
  const handleStatusChange = (e) => {
    setTicket({ ...ticket, status: e.target.value });
  };

  // 🔹 Add message (internal / customer)
  const handleAddMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      text: newMessage,
      isInternal: role !== "Customer",
    };
       <input type="file" />
    setTicket({
      ...ticket,
      messages: [...ticket.messages, message],
    });

    setNewMessage("");
  };

  // 🔹 Dummy save
  const handleUpdate = () => {
    alert("Ticket updated successfully (dummy)");
    navigate("/tickets");
  };

  if (loading) {
    return (
      <div>
        <Header />
        <p style={{ textAlign: "center" }}>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header />
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <Header />

      <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
        <h2>Ticket Details</h2>

        {/* Ticket Info */}
        <p><b>Title:</b> {ticket.title}</p>
        <p><b>Description:</b> {ticket.description}</p>
        <p><b>Priority:</b> {ticket.priority}</p>
        <p><b>Assigned To:</b> {ticket.assignedTo}</p>

        {/* Status */}
        <label><b>Status</b></label>
        <br />
        <select
          value={ticket.status}
          onChange={handleStatusChange}
          disabled={role === "Customer"}
          style={{ width: "100%", padding: "8px" }}
        >
          <option>Open</option>
          <option>In Progress</option>
          <option>Waiting for Customer</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>

        <hr />

        {/* Messages */}
        <h3>Conversation</h3>

        {ticket.messages.length === 0 && (
          <p>No messages yet</p>
        )}

        {ticket.messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              background: msg.isInternal ? "#ffe6e6" : "#e6f2ff",
              padding: "10px",
              marginBottom: "8px",
              borderRadius: "5px",
            }}
          >
            <small>
              {msg.isInternal ? "Internal Note" : "Customer Message"}
            </small>
            <p>{msg.text}</p>
          </div>
        ))}

        {/* Add message */}
        <textarea
          rows="3"
          placeholder={
            role === "Customer"
              ? "Reply to support..."
              : "Add internal / customer note..."
          }
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <button onClick={handleAddMessage}>
          Add Message
        </button>

        <br /><br />

        {role !== "Customer" && (
          <button
            onClick={handleUpdate}
            style={{ padding: "10px 20px", cursor: "pointer" }}
          >
            Update Ticket
          </button>
        )}
      </div>
    </div>
  );
}

export default TicketDetails;