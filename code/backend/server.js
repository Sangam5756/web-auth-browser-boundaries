const express = require("express");
const session = require("express-session");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(
  session({
    secret: "testing",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
    },
  })
);

app.post("/login", (req, res) => {
  req.session.user = { id: 1, name: "Sangam" };
  res.json({ message: "Logged in" });
});

app.post("/change-email", (req, res) => {
    console.log(req.body)
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  // state changes here
  res.json({
    message: "Email Changed",
  });
});



app.listen(3000,()=>{
    console.log("server is listening on port 3000");
})
