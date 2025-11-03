const mongoose = require("mongoose");

const uri = "mongodb+srv://aom630619_db_user:PMilaDIHmOMgCT7i@cluster0.n37s9mm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: String,
});

const Student = mongoose.model("Student", studentSchema);

async function main() {
  try {
    await mongoose.connect(uri);
    console.log("✅ Connected to MongoDB with Mongoose");

    const oneStudent = new Student({ name: "Omar", age: 20, grade: "A" });
    await oneStudent.save();
    console.log("Inserted one:", oneStudent);

    const manyStudents = await Student.insertMany([
      { name: "Layla", age: 21, grade: "B" },
      { name: "Ahmed", age: 22, grade: "A" },
      { name: "Sara", age: 23, grade: "C" },
    ]);
    console.log("Inserted many:", manyStudents.length);

    const allStudents = await Student.find();
    console.log("All students:", allStudents);

    const gradeAStudents = await Student.find({ grade: "A" });
    console.log("Students with grade A:", gradeAStudents);

    const updated = await Student.updateOne({ name: "Layla" }, { grade: "A+" });
    console.log("Updated documents:", updated.modifiedCount);

    const deleted = await Student.deleteOne({ name: "Sara" });
    console.log("Deleted documents:", deleted.deletedCount);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    // Close connection
    await mongoose.disconnect();
    console.log("🔌 Connection closed");
  }
}

// Run the script
main();
