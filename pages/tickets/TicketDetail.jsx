import React from "react";
import { useParams, Navigate } from "react-router-dom";
import { tickets } from "../../data/tickets";
import Header from "../../components/Header";

function TicketDetail() {
  const { id } = useParams();
  const ticket = tickets.find(t => t.id === Number(id));

  if (!ticket) return <Navigate to="/tickets" />;

  return (
    <div>
      <Header />
      <h2>Ticket #{ticket.id}</h2>
      <p>Customer: {ticket.customer}</p>
      <p>Status: {ticket.status}</p>
      {/* Add status update / comments form */}
    </div>
  );
}

export default TicketDetail;