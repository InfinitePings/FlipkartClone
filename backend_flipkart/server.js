const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/user/auth", require("./routes/userAuthRoutes"));
app.use("/api/user", require("./routes/userRoutes"));

app.use("/api/seller/auth", require("./routes/sellerAuthRoutes"));
app.use("/api/seller", require("./routes/sellerRoutes"));

app.use("/api/admin/auth", require("./routes/adminAuthRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.use("/api", require("./routes/productRoutes"));


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log("Server running")
    );
  })
  .catch((err) => console.error(err));
