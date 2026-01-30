export const tickets = [
  {
    id: 1,
    title: "Login issue",
    description: "User unable to login with correct credentials",
    status: "Open",
    priority: "High",
    assignedTo: "Agent 1",
    createdBy: "User 101",
    createdAt: "2026-01-10",
    messages: [
      {
        id: 1,
        text: "Issue reported by user",
        isInternal: false,
      },
    ],
    attachments: [], // Module 4 support
  },

  {
    id: 2,
    title: "Page not loading",
    description: "Dashboard page keeps loading",
    status: "Closed",
    priority: "Medium",
    assignedTo: "Agent 2",
    createdBy: "User 102",
    createdAt: "2026-01-11",
    messages: [],
    attachments: [],
  },

  {
    id: 3,
    title: "Feature request",
    description: "Need export option in report",
    status: "Open",
    priority: "Low",
    assignedTo: "Unassigned",
    createdBy: "User 103",
    createdAt: "2026-01-12",
    messages: [],
    attachments: [],
  },
];