"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    id;
    age;
    email;
}
let students = [
    new Student(1, 20, "sv1@example.com"),
    new Student(2, 19, "sv2@example.com"),
];
for (let s of students) {
    console.log(`${s.id} - ${s.age} - ${s.email}`);
}
