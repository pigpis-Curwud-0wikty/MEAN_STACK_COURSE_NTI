let users = [
  { id: 1, name: "Amina", age: 25 },
  { id: 2, name: "Khalid", age: 30 },
  { id: 3, name: "Layla", age: 22 },
];

const express = require("express");
const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Welcome to the User Info Server");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);
  if (!user) {
    res.status(404).send({ message: "User not found" });
    return;
  }
  res.send(user);
});

app.get("/search", (req, res) => {
  const nameQuery = req.query.name;
  if (!nameQuery) {
    res.status(400).send({ message: "Name query parameter is required" });
    return;
  }
  const matchedUsers = users.filter((user) =>
    user.name.toLowerCase().includes(nameQuery.toLowerCase())
  );
  res.json(matchedUsers);
});

app.post("/users", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).send({ message: "All fields are required" });
  }

  const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

  const newUser = { id: newId, name, age };
  users.push(newUser);

  res.status(201).send(newUser);
});

app.use((req, res) => {
  res.status(404).send({ message: "Route not found" });
});

app.listen(4000, () => {
  console.log("Server is running on port ${port}");
  console.log(`http://localhost:${port}/`);
});
