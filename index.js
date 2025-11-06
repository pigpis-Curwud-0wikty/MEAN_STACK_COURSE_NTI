// Task 1 – Primitive Types with Union
var userId = 123;
var isLoggedIn = true;
function printId(userId) {
    if (typeof userId === "number") {
        console.log("ID is number: ".concat(userId));
    }
    else {
        console.log("ID is string: ".concat(userId));
    }
}

// Task 2 – Complex Types (Arrays, Tuples, Nested Objects)

var usernames = ["Ziad", "Omar", "Sara"];
var httpResponse = [200, "OK", true];
var products = [
    { id: 1, name: "Laptop", price: 1500, tags: ["electronics", "tech"] },
    { id: 2, name: "Phone", price: 800, tags: ["mobile", "gadgets"] },
];
function printUser(user) {
    console.log("ID: ".concat(user.id, ", Name: ").concat(user.name));
    console.log("Location: x=".concat(user.location.x, ", y=").concat(user.location.y));
    if (user.email)
        console.log("Email: ".concat(user.email));
}
var add = function (a, b) { return a + b; };
var multiply = function (a, b) { return a * b; };
function operate(a, b, op) {
    return op(a, b);
}

// Task 5 – Combine & Work with Data

var users = [
    { id: 1, name: "Ziad", location: { x: 10, y: 20 }, email: "ziad@mail.com" },
    { id: 2, name: "Omar", location: { x: 5, y: 15 } },
];
function findUserById(id, users) {
    return users.find(function (u) { return u.id === Number(id); });
}
function updateUserLocation(id, newCoords) {
    var user = findUserById(id, users);
    if (user) {
        user.location = newCoords;
        console.log("\u2705 Updated location for ".concat(user.name));
    }
    else {
        console.log("\u274C User not found");
    }
}
function handleResponse(res) {
    if (res.status === "success") {
        console.log("Data:");
        res.data.forEach(function (item) { return console.log(item); });
    }
    else {
        console.log("Error:", res.message);
    }
}
function printEmployeeProfile(emp) {
    console.log("ID: ".concat(emp.id, ", Name: ").concat(emp.name, ", Age: ").concat(emp.age, ", Department: ").concat(emp.department));
}
var myCompany = {
    name: "TechCorp",
    employees: [
        { id: 1, name: "Ziad", age: 21, department: "Development" },
        { id: 2, name: "Omar", age: 22, department: "HR" },
    ],
    locations: [
        ["Cairo", "Egypt"],
        ["Berlin", "Germany"],
    ],
};
console.log("Company:", myCompany.name);
console.log("Employees:");
myCompany.employees.forEach(function (e) { return console.log(e.name); });
console.log("Locations:");
myCompany.locations.forEach(function (_a) {
    var city = _a[0], country = _a[1];
    return console.log("".concat(city, ", ").concat(country));
});
var settings = {
    theme: "dark",
    language: "en",
    notificationsEnabled: true,
};
//settings.theme = "light"; // Error: Cannot assign to 'theme' because it is a read-only property

// Task 11 – Data Filtering & Searching

function findEmployee(company, empId) {
    return company.employees.find(function (emp) { return emp.id === empId; });
}
function filterEmployeesByDept(company, dept) {
    return company.employees.filter(function (emp) { return emp.department === dept; });
}
console.log("Find Employee ID 1:", findEmployee(myCompany, 1));
console.log("Filter by Dept 'Development':", filterEmployeesByDept(myCompany, "Development"));
