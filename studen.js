var Course = /** @class */ (function () {
    function Course(courseName, grade) {
        this.courseName = courseName;
        this.grade = grade;
    }
    return Course;
}());
var Student = /** @class */ (function () {
    function Student(studentID, name, courses) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
        this.courses = courses;
    }
    Student.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    Student.prototype.getAverage = function () {
        var total = this.courses.reduce(function (sum, c) { return sum + c.grade; }, 0);
        return total / this.courses.length;
    };
    Student.prototype.displayInfo = function () {
        console.log("\u0E23\u0E2B\u0E31\u0E2A\u0E19\u0E31\u0E01\u0E28\u0E36\u0E01\u0E29\u0E32: ".concat(this.studentID, ", \u0E0A\u0E37\u0E48\u0E2D: ").concat(this.name));
        this.courses.forEach(function (c) {
            console.log("  \u0E27\u0E34\u0E0A\u0E32: ".concat(c.courseName, ", \u0E40\u0E01\u0E23\u0E14: ").concat(c.grade));
        });
        console.log("  \u0E40\u0E01\u0E23\u0E14\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22: ".concat(this.getAverage().toFixed(2), "\n"));
    };
    return Student;
}());
var students = [
    new Student(1, "Supisara", [
        new Course("Math", 3.5),
        new Course("English", 3.0),
        new Course("Science", 3.7),
        new Course("History", 3.2)
    ]),
    new Student(2, "Suchanan", [
        new Course("Math", 2.8),
        new Course("English", 3.2),
        new Course("Science", 3.4),
        new Course("History", 2.9)
    ]),
    new Student(3, "nuti", [
        new Course("Math", 3.9),
        new Course("English", 3.8),
        new Course("Science", 3.7),
        new Course("History", 3.6)
    ])
];
console.log("ข้อมูลนักศึกษาทั้งหมด (ก่อนเพิ่มวิชาใหม่)");
students.forEach(function (s) { return s.displayInfo(); });
students[0].addCourse(new Course("Programming", 3.8));
students[1].addCourse(new Course("Programming", 3.5));
students[2].addCourse(new Course("Programming", 4.0));
console.log(" ข้อมูลนักศึกษาทั้งหมด (หลังเพิ่มวิชาใหม่) ");
students.forEach(function (s) { return s.displayInfo(); });
