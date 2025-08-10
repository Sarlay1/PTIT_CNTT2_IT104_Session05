"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    info() {
        return `${this.title} - ${this.author}`;
    }
}
class Library {
    books = [];
    add(book) {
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
