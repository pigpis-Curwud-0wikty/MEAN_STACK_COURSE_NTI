const express = require("express");
const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const yaml = require("yaml");

const userRoutes = require("./routes/user");
const bookRoutes = require("./routes/books");

const app = express();
app.use(express.json());
app.use(userRoutes);
app.use(bookRoutes);

// تحميل ملف Swagger
const file = fs.readFileSync("./openapi.yaml", "utf8");
const swaggerDocument = yaml.parse(file);

// مسار واجهة Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

if (require.main === module) {
  app.listen(3000, () =>
    console.log("🚀 Server running on http://localhost:3000")
  );
}

module.exports = app;
