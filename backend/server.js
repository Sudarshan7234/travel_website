const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

require("./db");
const User = require("./user");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- REGISTER API ---------------- */
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashedPassword
    });

    await user.save();
    res.json({ message: "User registered successfully" });

  } catch (error) {
    res.status(400).json({ message: "Email already exists" });
  }
});

/* ---------------- LOGIN API ---------------- */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" });
  }

  res.json({ message: "Login successful" });
});

/* ---------------- SERVER START ---------------- */
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
