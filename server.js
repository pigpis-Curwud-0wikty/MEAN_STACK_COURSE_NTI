
const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
const port = 3000;

const users = [
  { id: 1, name: "Amina" },
  { id: 2, name: "Ali" },
  { id: 3, name: "Hassan" },
];

app.get("/greeting", (req, res) => {
  const method = req.method;
  const path = req.path;

  res.set("Content-Type", "text/plain");
  res.status(200);
  res.send(`Method: ${method}, Path: ${path}`);
});

app.get("/filter", (req, res) => {
  const category = req.query.category;
  const sort = req.query.sort;

  res.send(`Category: ${category}, Sort: ${sort}`);
});

app.get("/users", (req, res) => {
  const search = req.query.name;

  // 1️⃣ If no search query is given, return all users
  if (!search) {
    res.json(users);
    return; // ⛔ stop the function here
  }

  // 2️⃣ If a search query is given, filter the users
  const results = users.filter((user) => {
    return user.name.toLowerCase().includes(search.toLowerCase());
  });

  res.json(results);
});

app.get("/search", (req, res) => {
  const name = req.query.name;
  const age = req.query.age;
  res.send(`Searching for user: ${name}, Age: ${age}`);
});

app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find((u) => u.id === id);
  if (!user) {
    res.json({ message: "User not found" });
    return;
  }
  res.json(user);
});

app.post("/submit", (req, res) => {
  console.log(req.body);
  res.send({ message: "form created" });
});


app.use((req, res) => {
  res.status(404).send("Not Found");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`http://localhost:${port}/`);
});
