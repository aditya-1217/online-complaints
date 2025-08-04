const express = require("express");
const cors = require("cors");
require("./config");
const {
  ComplaintSchema,
  UserSchema,
  AssignedComplaint,
  MessageSchema,
} = require("./Schema");
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.use(cors());

/* ---------------------------------- MESSAGES ---------------------------------- */
app.post("/messages", async (req, res) => {
  try {
    const { name, message, complaintId } = req.body;
    const messageData = new MessageSchema({ name, message, complaintId });
    const messageSaved = await messageData.save();
    res.status(200).json(messageSaved);
  } catch (error) {
    res.status(500).json({ error: "Failed to send message" });
  }
});

app.get("/messages/:complaintId", async (req, res) => {
  try {
    const { complaintId } = req.params;
    const messages = await MessageSchema.find({ complaintId }).sort("-createdAt");
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve messages" });
  }
});

/* ---------------------------------- SIGN UP ---------------------------------- */
app.post("/SignUp", async (req, res) => {
  try {
    const { name, email, password, phone, userType } = req.body;

    if (!name || !email || !password || !phone || !userType) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existingUser = await UserSchema.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const newUser = new UserSchema({ name, email, password, phone, userType });
    const resultUser = await newUser.save();
    res.status(201).json(resultUser);
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
});

/* ---------------------------------- LOGIN ---------------------------------- */
app.post("/Login", async (req, res) => {
  const { email, password } = req.body;
  const user = await UserSchema.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "User doesn't exist" });
  }

  if (user.password === password) {
    res.json(user);
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

/* ---------------------------- FETCH USERS BY ROLE ----------------------------- */
app.get("/AgentUsers", async (req, res) => {
  try {
    const users = await UserSchema.find({ userType: "Agent" });
    if (!users.length) return res.status(404).json({ error: "User not found" });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/OrdinaryUsers", async (req, res) => {
  try {
    const users = await UserSchema.find({ userType: "Ordinary" });
    if (!users.length) return res.status(404).json({ error: "User not found" });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/* -------------------------- FETCH SINGLE AGENT BY ID -------------------------- */
app.get("/AgentUsers/:agentId", async (req, res) => {
  try {
    const { agentId } = req.params;
    const user = await UserSchema.findById(agentId);
    if (user && user.userType === "Agent") {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: "Agent not found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/* ------------------------------- DELETE ORDINARY USER ------------------------------- */
app.delete("/OrdinaryUsers/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserSchema.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    await UserSchema.deleteOne({ _id: id });
    await ComplaintSchema.deleteOne({ userId: id });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/* ---------------------------- REGISTER A COMPLAINT ---------------------------- */
app.post("/Complaint/:id", async (req, res) => {
  try {
    const user = await UserSchema.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const complaint = new ComplaintSchema(req.body);
    const resultComplaint = await complaint.save();
    res.status(200).json(resultComplaint);
  } catch (error) {
    res.status(500).json({ error: "Failed to register complaint" });
  }
});

/* --------------------------- USER COMPLAINT HISTORY --------------------------- */
app.get("/status/:id", async (req, res) => {
  try {
    const user = await UserSchema.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const complaints = await ComplaintSchema.find({ userId: req.params.id });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve user" });
  }
});

/* ------------------------- GET ALL COMPLAINTS (ADMIN) ------------------------ */
app.get("/status", async (req, res) => {
  try {
    const complaints = await ComplaintSchema.find();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve complaints" });
  }
});

/* ---------------------------- ASSIGN COMPLAINT (ADMIN) ---------------------------- */
app.post("/assignedComplaints", async (req, res) => {
  try {
    const assignedComplaint = await AssignedComplaint.create(req.body);
    res.status(201).json(assignedComplaint);
  } catch (error) {
    res.status(500).json({ error: "Failed to add assigned complaint" });
  }
});

/* ----------------------- AGENT: VIEW ASSIGNED COMPLAINTS ---------------------- */
app.get("/allcomplaints/:agentId", async (req, res) => {
  try {
    const agentId = req.params.agentId;
    const complaints = await AssignedComplaint.find({ agentId });

    const complaintIds = complaints.map(c => c.complaintId);
    const complaintDetails = await ComplaintSchema.find({ _id: { $in: complaintIds } });

    const updatedComplaints = complaints.map((c) => {
      const details = complaintDetails.find(d => d._id.toString() === c.complaintId.toString());
      return { ...c._doc, ...details?._doc };
    });

    res.json(updatedComplaints);
  } catch (error) {
    res.status(500).json({ error: "Failed to get complaints" });
  }
});

/* ------------------------- ADMIN: UPDATE USER PROFILE ------------------------ */
app.put("/user/:_id", async (req, res) => {
  try {
    const { _id } = req.params;
    const { name, email, phone } = req.body;
    const user = await UserSchema.findByIdAndUpdate(_id, { name, email, phone }, { new: true });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to update the user" });
  }
});

/* -------------------- AGENT: UPDATE COMPLAINT STATUS --------------------- */
app.put("/complaint/:complaintId", async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { status } = req.body;

    if (!complaintId || !status) {
      return res.status(400).json({ error: "Missing complaintId or status" });
    }

    const updatedComplaint = await ComplaintSchema.findByIdAndUpdate(complaintId, { status }, { new: true });
    await AssignedComplaint.findOneAndUpdate({ complaintId }, { status }, { new: true });

    if (!updatedComplaint) return res.status(404).json({ error: "Complaint not found" });

    res.json(updatedComplaint);
  } catch (error) {
    res.status(500).json({ error: "Failed to update complaint" });
  }
});

/* ---------------------------- START SERVER ---------------------------- */
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
