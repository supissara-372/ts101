var employees = [
    { id: 1, name: "four", position: "Manager", salary: 70000 },
    { id: 2, name: "noon", position: "Designer", salary: 45000 },
    { id: 3, name: "big", position: "Graphic Designer", salary: 45000 },
];
function findEmployeeByName(name) {
    return employees.find(function (emp) { return emp.name.toLowerCase() === name.toLowerCase(); });
}
console.log();
employees.forEach(function (emp) {
    console.log("ID: ".concat(emp.id, ", Name: ").concat(emp.name, ", Position: ").concat(emp.position, ", Salary: ").concat(emp.salary));
});
var searchName = "nen";
var result = findEmployeeByName(searchName);
console.log("ชื่อพนักงานที่ค้นหา : ", searchName);
if (result) {
    console.log("ID: ".concat(result.id, ", Name: ").concat(result.name, ", Position: ").concat(result.position, ", Salary: ").concat(result.salary));
}
else {
    console.log("ไม่พบข้อมูลพนักงาน");
}
