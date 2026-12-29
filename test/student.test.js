import assert from "node:assert/strict";
import test from "node:test";
import { Student } from "../models/Student.js";
import { getGrade } from "../utils/grade.js";

test("getGrade assigns the expected grade at each threshold", () => {
  const cases = [
    [0, "E"],
    [30, "D"],
    [35, "D+"],
    [40, "C-"],
    [45, "C"],
    [50, "C+"],
    [55, "B-"],
    [60, "B"],
    [65, "B+"],
    [70, "A-"],
    [75, "A"],
    [85, "A+"],
    [100, "A+"],
  ];

  for (const [marks, expected] of cases) {
    assert.equal(getGrade(marks), expected);
  }
});

test("Student accepts valid name and marks", async () => {
  const student = new Student({ name: "  Alex  ", marks: 85 });

  await assert.doesNotReject(student.validate());
  assert.equal(student.name, "Alex");
});

test("Student rejects nonnumeric and out-of-range marks", async (t) => {
  await t.test("nonnumeric marks", async () => {
    const student = new Student({ name: "Alex", marks: "not a number" });

    await assert.rejects(student.validate(), (error) => {
      assert.equal(error.name, "ValidationError");
      assert.equal(error.errors.marks.message, "Marks must be a number.");
      return true;
    });
  });

  await t.test("marks above 100", async () => {
    const student = new Student({ name: "Alex", marks: 101 });

    await assert.rejects(student.validate(), (error) => {
      assert.equal(error.name, "ValidationError");
      assert.equal(error.errors.marks.message, "Marks must be between 0 and 100.");
      return true;
    });
  });
});
