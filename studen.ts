class Course {
    constructor(public courseName: string, public grade: number) {}
}
class Student {
    courses: Course[] = [];

    constructor(public studentID: number, public name: string, courses: Course[]) {
        this.courses = courses;
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }

    displayInfo(): void {
        console.log(`รหัสนักศึกษา: ${this.studentID}, ชื่อ: ${this.name}`);
        this.courses.forEach(c => {
            console.log(`  วิชา: ${c.courseName}, เกรด: ${c.grade}`);
        });
        console.log(`  เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
    }
}
const students: Student[] = [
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
students.forEach(s => s.displayInfo());

students[0].addCourse(new Course("Programming", 3.8));
students[1].addCourse(new Course("Programming", 3.5));
students[2].addCourse(new Course("Programming", 4.0));

console.log(" ข้อมูลนักศึกษาทั้งหมด (หลังเพิ่มวิชาใหม่) ");
students.forEach(s => s.displayInfo());
