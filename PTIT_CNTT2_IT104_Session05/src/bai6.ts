class Book {
  constructor(private title: string, private author: string) {}
  info(): string {
    return `${this.title} - ${this.author}`;
  }
}

class Library {
  books: Book[] = [];
  add(book: Book) {
    this.books.push(book);
  }
  show() {
    this.books.forEach((b, i) => console.log(`Sách ${i + 1}: ${b.info()}`));
  }
}

const lib = new Library();
lib.add(new Book("Dế Mèn", "Tô Hoài"));
lib.add(new Book("Truyện Kiều", "Nguyễn Du"));
lib.show();