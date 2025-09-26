// backend/src/controllers/supportController.js

// Create a support ticket
export const createTicket = async (req, res) => {
  try {
    const { subject, message, userId } = req.body;

    if (!subject || !message || !userId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Yaha tum apna DB model use kar sakte ho (example ke liye Ticket model banega)
    // const ticket = new Ticket({ subject, message, userId });
    // await ticket.save();

    res.status(201).json({ message: "Support ticket created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all tickets (for admin/support team)
export const getTickets = async (req, res) => {
  try {
    // Example (agar DB use karte ho)
    // const tickets = await Ticket.find();
    const tickets = [
      { id: 1, subject: "Login issue", message: "Can't login", userId: "123" },
      { id: 2, subject: "Payment failed", message: "UPI not working", userId: "456" },
    ];

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
