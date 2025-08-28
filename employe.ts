interface Employee {
    id: number;
    name: string;
    position: string; 
    salary: number;
}
const employees: Employee[] = [
    { id: 1, name: "four", position: "Manager", salary: 70000 },
    { id: 2, name: "noon", position: "Designer", salary: 45000 },
    { id: 3, name: "big", position: "Graphic Designer", salary: 45000 },
];
function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}
console.log( );
employees.forEach(emp => {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});
const searchName = "nen";
const result = findEmployeeByName(searchName);
console.log("ชื่อพนักงานที่ค้นหา : " , searchName);
if (result) {
    console.log(`ID: ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`);
} else {
    console.log("ไม่พบข้อมูลพนักงาน");
}

