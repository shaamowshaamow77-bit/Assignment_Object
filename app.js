// 1. Student object & display all info
const student1 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "A"
};
console.log(student1);

// 2. Car object (dot notation)
const car = {
  brand: "Toyota",
  model: "Corolla",
  color: "Blue",
  year: 2023
};
console.log(car.brand, car.model);

// 3. Book object (bracket notation)
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction"
};
console.log(book["title"], book["author"]);

// 4. Update properties with dot notation
const student4 = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "B"
};
student4.age = 21;
student4.grade = "A";
console.log(student4);

// 5. Update city with bracket notation
const customer5 = {
  name: "Hodan",
  phone: "0612345678",
  city: "Mogadishu"
};
customer5["city"] = "Hargeisa";
console.log(customer5);

// 6. Add properties (dot & bracket notation)
const student6 = {
  name: "Amina",
  major: "Data Science"
};
student6.nationality = "Somali";
student6["phoneNumber"] = "0615555555";
console.log(student6);

// 7. greet() method using this
const student7 = {
  name: "Ahmed",
  age: 22,
  major: "Information Technology",
  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
};
student7.greet();

// 8. bankAccount with showBalance()
const bankAccount = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance() {
    console.log(`Holder: ${this.holderName}, Balance: ${this.balance}`);
  }
};
bankAccount.showBalance();

// 9. product with calculateTotal()
const product9 = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal() {
    return this.price * this.quantity;
  }
};
console.log(product9.calculateTotal());

// 10. for...in loop on employee
const employee10 = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900
};
for (let key in employee10) {
  console.log(`${key}: ${employee10[key]}`);
}

// 11. Object.keys()
const student11 = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A"
};
console.log(Object.keys(student11));

// 12. Object.values()
const student12 = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B"
};
console.log(Object.values(student12));

// 13. Object.entries()
const product13 = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20
};
for (const [key, value] of Object.entries(product13)) {
  console.log(`${key}: ${value}`);
}

// 14. Object with courses array
const student14 = {
  name: "Ahmed",
  age: 21,
  major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"]
};
console.log(student14.name);
console.log(student14.courses);

// 15. Object with skills array
const employee15 = {
  name: "Hodan",
  position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee15.name);
console.log(employee15.skills);

// 16. Restaurant menu (first & last items)
const restaurant = {
  name: "Hodan Restaurant",
  location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
const firstItem = restaurant.menu[0];
const lastItem = restaurant.menu[restaurant.menu.length - 1];
console.log(restaurant.name, firstItem, lastItem);

// 17. Push & modify array inside object
const student17 = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student17.courses.push("NLP");
const dbIndex = student17.courses.indexOf("Database");
if (dbIndex !== -1) {
  student17.courses[dbIndex] = "SQL";
}
console.log(student17);

// 18. Nested address object
const student18 = {
  name: "Abdullahi",
  address: {
    city: "Mogadishu",
    district: "Hodan",
    street: "Makaar"
  }
};
console.log(student18.name, student18.address.city);

// 19. Nested account object
const customer19 = {
  name: "Khadra",
  account: {
    accountNumber: "ACC5001",
    accountType: "Savings",
    balance: 3200
  }
};
console.log(customer19.name, customer19.account.balance);

// 20. Update nested contact object
const employee20 = {
  name: "Hassan",
  position: "IT Manager",
  contact: {
    phone: "0611122334",
    email: "hassan@company.com"
  }
};
employee20.contact.phone = "0619988776";
console.log(employee20.contact);

// 21. Combined array + nested object
const student21 = {
  name: "Mohamed",
  studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: {
    city: "Mogadishu",
    district: "Wadajir"
  }
};
console.log(student21.name, student21.courses[1], student21.address.city);

// 22. Product with features & supplier
const product22 = {
  name: "Laptop",
  price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: {
    name: "SomTech",
    country: "Somalia"
  }
};
console.log(product22.name, product22.features, product22.supplier.name);

// 23. Constructor function & this
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}
const s1 = new Student("Ali", 20, "Computer Science");
const s2 = new Student("Amina", 22, "Data Science");
console.log(s1);
console.log(s2);

// 24. Car class with showInfo()
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
  showInfo() {
    console.log(`Brand: ${this.brand}, Year: ${this.year}`);
  }
}
const car1 = new Car("Toyota", 2022);
const car2 = new Car("BMW", 2024);
car1.showInfo();
car2.showInfo();

// 25. JSON parse, update, stringify
const jsonString = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
const studentObj = JSON.parse(jsonString);
console.log(studentObj.name, studentObj.courses);
studentObj.university = "Jamhuriya University";
const updatedJsonString = JSON.stringify(studentObj);
console.log(updatedJsonString);