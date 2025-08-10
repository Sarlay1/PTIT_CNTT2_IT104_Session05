"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    age;
    species;
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log(`Phat ra am thanh`);
    }
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
    getAge() {
        return this.age;
    }
}
class Dog extends Animal {
    breed;
    constructor(name, age, breed) {
        super(name, age, "Dog");
        this.breed = breed;
    }
    speak() {
        console.log(`Woof!`);
    }
}
