class Employee {
  public name: string;
  protected company: string;
  private phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  printInfo(): void {
    console.log(`Tên: ${this.name}`);
    console.log(`Công ty: ${this.company}`);
    console.log(`SĐT: ${this.phone}`);
  }
}

const emp = new Employee("Đạt", "FPT", "000012345");
emp.printInfo();