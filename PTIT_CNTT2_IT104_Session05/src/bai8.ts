class Book {
  constructor(private id: number, private title: string, private author: string) {}

  getTitle(): string {
    return this.title.toLowerCase();
  }

  info(): string {
    return `${this.id}: ${this.title} - ${this.author}`;
  }
}

class Library {
  books: Book[] = [];

  add(book: Book): void {
    this.books.push(book);
  }

  findByTitle(keyword: string): void {
    const found = this.books.filter(b => b.getTitle().includes(keyword.toLowerCase()));
    found.forEach(b => console.log(b.info()));
  }
}

const lib = new Library();
lib.add(new Book(1, "Dế Mèn", "Tô Hoài"));
lib.add(new Book(2, "Truyện Kiều", "Nguyễn Du"));
lib.add(new Book(3, "Chí Phèo", "Nam Cao"));

lib.findByTitle("kiều");