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
    getTitle() {
        return this.title.toLowerCase();
    }
    info() {
        return `${this.id}: ${this.title} - ${this.author}`;
    }
}
class Library {
    books = [];
    add(book) {
        this.books.push(book);
    }
    findByTitle(keyword) {
        const found = this.books.filter(b => b.getTitle().includes(keyword.toLowerCase()));
        found.forEach(b => console.log(b.info()));
    }
}
const lib = new Library();
lib.add(new Book(1, "Dế Mèn", "Tô Hoài"));
lib.add(new Book(2, "Truyện Kiều", "Nguyễn Du"));
lib.add(new Book(3, "Chí Phèo", "Nam Cao"));
lib.findByTitle("kiều");
