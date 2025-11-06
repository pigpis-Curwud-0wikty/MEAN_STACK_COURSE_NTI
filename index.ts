// ============================
// Task 1 – Primitive Types with Union
// ============================

let userId: number | string = 123;
let isLoggedIn: boolean = true;

function printId(userId: number | string): void {
  if (typeof userId === "number") {
    console.log(`ID is number: ${userId}`);
  } else {
    console.log(`ID is string: ${userId}`);
  }
}

// ============================
// Task 2 – Complex Types (Arrays, Tuples, Nested Objects)
// ============================

let usernames: string[] = ["Ziad", "Omar", "Sara"];

let httpResponse: [number, string, boolean] = [200, "OK", true];

let products = [
  { id: 1, name: "Laptop", price: 1500, tags: ["electronics", "tech"] },
  { id: 2, name: "Phone", price: 800, tags: ["mobile", "gadgets"] },
];

// ============================
//  Task 3 – User-Defined Types (Interface & Type Alias)
// ============================

type Coordinates = {
  x: number;
  y: number;
};

interface User {
  id: number;
  name: string;
  location: Coordinates;
  email?: string;
}

function printUser(user: User): void {
  console.log(`ID: ${user.id}, Name: ${user.name}`);
  console.log(`Location: x=${user.location.x}, y=${user.location.y}`);
  if (user.email) console.log(`Email: ${user.email}`);
}

// ============================
// Task 4 – Function Types
// ============================

type MathOp = (a: number, b: number) => number;

const add: MathOp = (a, b) => a + b;
const multiply: MathOp = (a, b) => a * b;

function operate(a: number, b: number, op: MathOp): number {
  return op(a, b);
}

// ============================
// Task 5 – Combine & Work with Data
// ============================

let users: User[] = [
  { id: 1, name: "Ziad", location: { x: 10, y: 20 }, email: "ziad@mail.com" },
  { id: 2, name: "Omar", location: { x: 5, y: 15 } },
];

function findUserById(id: number | string, users: User[]): User | undefined {
  return users.find((u) => u.id === Number(id));
}

function updateUserLocation(id: number | string, newCoords: Coordinates): void {
  const user = findUserById(id, users);
  if (user) {
    user.location = newCoords;
    console.log(`Updated location for ${user.name}`);
  } else {
    console.log(`User not found`);
  }
}

// ============================
// Task 6 – Advanced Union & Type Narrowing
// ============================

type ApiResponse =
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function handleResponse(res: ApiResponse): void {
  if (res.status === "success") {
    console.log("Data:");
    res.data.forEach((item) => console.log(item));
  } else {
    console.log("Error:", res.message);
  }
}

// ============================
// Task 7 – Intersection Types
// ============================

type Person = { name: string; age: number };
type Employee = { id: number; department: string };
type EmployeeProfile = Person & Employee;

function printEmployeeProfile(emp: EmployeeProfile): void {
  console.log(
    `ID: ${emp.id}, Name: ${emp.name}, Age: ${emp.age}, Department: ${emp.department}`
  );
}

// ============================
// Task 8 – Nested Complex Structures
// ============================

interface Company {
  name: string;
  employees: EmployeeProfile[];
  locations: [string, string][];
}

const myCompany: Company = {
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

console.log("🏢 Company:", myCompany.name);
console.log("👨‍💻 Employees:");
myCompany.employees.forEach((e) => console.log(e.name));
console.log("📍 Locations:");
myCompany.locations.forEach(([city, country]) =>
  console.log(`${city}, ${country}`)
);

// ============================
// ✅ Task 9 – Function Types with Callbacks
// ============================

type Transformer = (name: string) => string;

function processNames(names: string[], transformer: Transformer): string[] {
  return names.map(transformer);
}

const toUpperCase: Transformer = (name) => name.toUpperCase();
const addTitle: Transformer = (name) => `Mr./Ms. ${name}`;

console.log(processNames(["ziad", "omar"], toUpperCase));
console.log(processNames(["ziad", "omar"], addTitle));

// ============================
// ✅ Task 10 – Optional & Readonly Properties
// ============================

type Settings = {
  readonly theme: "light" | "dark";
  readonly language: string;
  readonly notificationsEnabled?: boolean;
};

const settings: Settings = {
  theme: "dark",
  language: "en",
  notificationsEnabled: true,
};

// ❌ settings.theme = "light"; // Error: Cannot assign to 'theme' because it is a read-only property

// ============================
// ✅ Task 11 – Data Filtering & Searching
// ============================

function findEmployee(company: Company, empId: number): EmployeeProfile | undefined {
  return company.employees.find((emp) => emp.id === empId);
}

function filterEmployeesByDept(company: Company, dept: string): EmployeeProfile[] {
  return company.employees.filter((emp) => emp.department === dept);
}

console.log("🔍 Find Employee ID 1:", findEmployee(myCompany, 1));
console.log("🧭 Filter by Dept 'Development':", filterEmployeesByDept(myCompany, "Development"));
