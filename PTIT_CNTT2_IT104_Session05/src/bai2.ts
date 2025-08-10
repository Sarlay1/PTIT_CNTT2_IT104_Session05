class Student {
  constructor(id: number, age: number, email: string) {
    this.id = id;
    this.age = age;
    this.email = email;
  }

  id: number;
  age: number;
  email: string;
}

let students: Student[] = [
  new Student(1, 20, "sv1@example.com"),
  new Student(2, 19, "sv2@example.com"),
];

for (let s of students) {
  console.log(`${s.id} - ${s.age} - ${s.email}`);
}