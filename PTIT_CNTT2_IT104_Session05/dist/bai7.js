"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    update(title, author) {
        this.title = title;
        this.author = author;
    }
    info() {
        return `${this.id}: ${this.title} - ${this.author}`;
    }
    getId() {
        return this.id;
    }
}
class Library {
    books = [];
    add(book) {
        this.books.push(book);
    }
    updateBook(id, title, author) {
        const book = this.books.find(b => b.getId() === id);
        if (book)
            book.update(title, author);
    }
    show() {
        this.books.forEach(b => console.log(b.info()));
    }
}
const lib = new Library();
lib.add(new Book(1, "Dế Mèn", "Tô Hoài"));
lib.add(new Book(2, "Truyện Kiều", "Nguyễn Du"));
lib.add(new Book(3, "Tắt Đèn", "Ngô Tất Tố"));
lib.updateBook(2, "Kiều", "Nguyễn Du");
lib.show();
