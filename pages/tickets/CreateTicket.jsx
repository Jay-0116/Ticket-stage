import React, { useState } from "react";
import { PRIORITY } from "../../data/ticketConstants";

const CreateTicket = () => {
  const [ticket, setTicket] = useState({
    subject: "",
    description: "",
    priority: "Low",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ticket created (frontend only)");
    console.log(ticket);
  };

  return (
    <div>
      <h2>Create Ticket</h2>

      <input
        placeholder="Subject"
        onChange={(e) =>
          setTicket({ ...ticket, subject: e.target.value })
        }
      />

      <br /><br />

      <textarea
        placeholder="Description"
        onChange={(e) =>
          setTicket({ ...ticket, description: e.target.value })
        }
      />

      <br /><br />

      <select
        onChange={(e) =>
          setTicket({ ...ticket, priority: e.target.value })
        }
      >
        {PRIORITY.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>

      <br /><br />

      <button>Create Ticket</button>
    </div>
  );
};

export default CreateTicket;