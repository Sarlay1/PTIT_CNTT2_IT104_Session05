class Book {
  constructor(
    private id: number,
    private title: string,
    private author: string
  ) {}

  update(title: string, author: string): void {
    this.title = title;
    this.author = author;
  }

  info(): string {
    return `${this.id}: ${this.title} - ${this.author}`;
  }

  getId(): number {
    return this.id;
  }
}

class Library {
  books: Book[] = [];

  add(book: Book): void {
    this.books.push(book);
  }

  updateBook(id: number, title: string, author: string): void {
    const book = this.books.find(b => b.getId() === id);
    if (book) book.update(title, author);
  }

  show(): void {
    this.books.forEach(b => console.log(b.info()));
  }
}

const lib = new Library();
lib.add(new Book(1, "Dế Mèn", "Tô Hoài"));
lib.add(new Book(2, "Truyện Kiều", "Nguyễn Du"));
lib.add(new Book(3, "Tắt Đèn", "Ngô Tất Tố"));

lib.updateBook(2, "Kiều", "Nguyễn Du");
lib.show();