class Vehicle {
  readonly id: number;
  public name: string;
  protected year: number;
  private company: string;

  constructor(id: number, name: string, year: number, company: string) {
    this.id = id;
    this.name = name;
    this.year = year;
    this.company = company;
  }

  printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Tên xe: ${this.name}`);
    console.log(`Năm sản xuất: ${this.year}`);
    console.log(`Hãng: ${this.company}`);
  }
}

const emp = new Vehicle(101, "VinFast VF5", 2023, "VinFast");
emp.printInfo();