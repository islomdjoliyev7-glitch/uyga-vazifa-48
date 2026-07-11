// 1️⃣ User klassidan foydalanib 2–3 obyekt yarating
// 2️⃣ Product va Car klasslarini bog‘lab obyektlar yarating
// 3️⃣ Counter klassida increment va decrement metodlarini yozing
// 4️⃣ Har bir obyekt uchun metodlarni chaqirib natijani console.log da ko‘rsating
// 5️⃣ Loyihani GitHub ga yuklang

class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Assalomu alaykum, mening ismim ${this.name} va men ${this.age} yoshdaman.`);
    }
}


// 1️⃣ User klassidan 2-3 obyekt yaratish
const user1 = new User("Ali", 22);
const user2 = new User("Vali", 34);
const user3 = new User("Sardor", 28);


// 2️⃣ Product va Car klasslarini bog‘lash (inheritance)
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

class Car extends Product {
    constructor(name, price, brand) {
        super(name, price);
        this.brand = brand;
    }

    display() {
        console.log(`Moshin : ${this.name}, ${this.brand}, narxi ${this.price}`);
    }
}


// 3️⃣ Counter klassi
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;
        console.log(`Count: ${this.count}`);
    }

    decrement() {
        this.count--;
        console.log(`Count: ${this.count}`);
    }
}


// 4️⃣ Metodlarni chaqirish
user1.greet();
user2.greet();
user3.greet();

const car1 = new Car("BMW X7", 120000, "BMW");
car1.display();

const counter = new Counter();
counter.increment();
counter.increment();
counter.decrement();
