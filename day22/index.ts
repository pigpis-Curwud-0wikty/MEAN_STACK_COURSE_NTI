// Task 1  (Type Assertion)
let data: unknown = "TypeScript";

let length = (data as string).length;

console.log(`Length of string = ${length}`);

// Task 2  (Class Car)
class Car {
  brand: string;
  year: number;

  constructor(brand: string, year: number) {
    this.brand = brand;
    this.year = year;
  }

  printInfo(): void {
    console.log(`${this.brand} - ${this.year}`);
  }
}

const car1 = new Car("Toyota", 2022);
car1.printInfo();

// Task 3  (Interface Drivable)
interface Drivable {
  drive(): void;
}

class Truck implements Drivable {
  model: string;

  constructor(model: string) {
    this.model = model;
  }

  drive(): void {
    console.log(`Driving the ${this.model} truck...`);
  }
}

const myTruck = new Truck("Volvo");
myTruck.drive();

// Task 4  (Type Narrowing)
function printId(id: string | number): void {
  if (typeof id === "number") {
    console.log(`ID is number: ${id}`);
  } else {
    console.log(`ID is string: ${id}`);
  }
}

printId(100);
printId("ABC123");

// Task 5 Type Narrowing (in operator)
type Admin = { username: string; isAdmin: boolean; permissions: string[] };
type Editor = { username: string; canEdit: boolean; sections: string[] };
type Viewer = { username: string };

function printRole(user: Admin | Editor | Viewer): void {
  if ("isAdmin" in user) {
    console.log(
      `Admin ${user.username} has permissions: ${user.permissions.join(", ")}`
    );
  } else if ("canEdit" in user) {
    if (user.sections.length === 0) {
      console.log(`Editor ${user.username} has no sections assigned`);
    } else {
      console.log(
        `Editor ${user.username} can edit sections: ${user.sections.join(", ")}`
      );
    }
  } else {
    console.log(`Viewer ${user.username}`);
  }
}

printRole({ username: "Ziad", isAdmin: true, permissions: ["read", "write"] });
printRole({ username: "Omar", canEdit: true, sections: [] });
printRole({ username: "Sara" });

// Task 6 Basic Generic Function
function wrapInArray<T>(value: T): T[] {
  return [value];
}

const result1 = wrapInArray(5);
const result2 = wrapInArray("Hello");

console.log(result1); // [5]
console.log(result2); // ["Hello"]

// Bouns Part
// ==========================================
// 🧩 Bonus Section Solutions
// ==========================================

// ==========================================
// ✅ Task 1 – Type Assertion (Config Object)
// ==========================================

// دالة تستقبل كائن من نوع unknown
// ونقوم باستخدام type assertion لتأكيد نوعه على أنه كائن به خاصية settings
// والتي تحتوي على theme و version
function processConfig(config: unknown) {
  // هنا نؤكد أن config هو كائن يحتوي على settings من نوع معين
  const typedConfig = config as {
    settings: { theme: string; version: number };
  };

  // نطبع الـ theme مباشرة
  console.log(`🎨 Theme: ${typedConfig.settings.theme}`);
}

// تجربة الدالة
processConfig({ settings: { theme: "dark", version: 2 } });

// ==========================================
// ✅ Task 2 – Type Assertion with DOM
// ==========================================

// نختار عنصر input من صفحة HTML
const input = document.querySelector("#username");

// نستخدم type assertion لتحويله إلى HTMLInputElement
// بدون استخدام if أو null check
(input as HTMLInputElement).value = "Hello";

// ==========================================
// ✅ Task 3 – Classes with Interface (Serializable)
// ==========================================

// واجهة تحتوي على دالة toJSON
interface Serializable {
  toJSON(): string;
}

// كلاس User ينفذ الواجهة Serializable 
class User implements Serializable {
  constructor(
    public id: number,
    public name: string
  ) {}

  toJSON(): string {
    // تحويل الكائن إلى JSON String
    return JSON.stringify({ id: this.id, name: this.name });
  }
}

// إنشاء مجموعة من المستخدمين
const users: User[] = [
  new User(1, "Ziad"),
  new User(2, "Omar"),
  new User(3, "Sara"),
];

// تحويل جميع المستخدمين إلى JSON strings
const jsonUsers = users.map((user) => user.toJSON());
console.log("🧑‍💻 Users as JSON:", jsonUsers);

// ==========================================
// ✅ Task 4 – Logger Interface
// ==========================================

// واجهة Logger تحتوي على دالة log
interface Logger {
  log(message: string): void;
}

// كلاس يقوم بالطباعة العادية
class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(message);
  }
}

// كلاس آخر يضيف بادئة [LOG] قبل الطباعة
class PrefixedLogger implements Logger {
  log(message: string): void {
    console.log(`[LOG]: ${message}`);
  }
}

// دالة تستخدم أي نوع Logger
function runLogger(logger: Logger) {
  logger.log("This is a test message.");
}

// نجرب الاثنين
runLogger(new ConsoleLogger()); // يطبع الرسالة فقط
runLogger(new PrefixedLogger()); // يطبع الرسالة مع [LOG]

// ==========================================
// ✅ Task 5 – Type Narrowing (Discriminated Union)
// ==========================================

// تعريف الأنواع
type Circle = { kind: "circle"; radius: number };
type Rectangle = { kind: "rectangle"; width: number; height: number };

// دالة لحساب المساحة حسب النوع
function calculateArea(shape: Circle | Rectangle): number {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.width * shape.height;
  }
}

// تجربة
console.log("⭕ Circle area:", calculateArea({ kind: "circle", radius: 5 }));
console.log(
  "⬛ Rectangle area:",
  calculateArea({ kind: "rectangle", width: 4, height: 6 })
);

// ==========================================
// ✅ Task 6 – Type Narrowing using "in" Operator
// ==========================================

// تعريف الأنواع
// type Admin = { username: string; isAdmin: boolean };
type Guest = { username: string; guestId: number };

// دالة تطبع معلومات المستخدم حسب النوع
function printInfo(user: Admin | Guest): void {
  if ("isAdmin" in user) {
    console.log(`👑 Admin: ${user.username}`);
  } else {
    console.log(`🙋 Guest: ${user.username} - ID ${user.guestId}`);
  }
}

// تجربة
// printInfo({ username: "Ziad", isAdmin: true });
printInfo({ username: "Omar", guestId: 101 });

// ==========================================
// ✅ Task 7 – Generic Function (mergeObjects)
// ==========================================

// دالة عامة (Generic Function) تدمج بين كائنين
function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

// تجربة
const merged = mergeObjects({ name: "Ali" }, { age: 30 });
console.log("🧩 Merged Object:", merged);
