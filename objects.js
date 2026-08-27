// const book1 = {
//     title: "Development basics",
//     author: "John Doe",
//     pages: 224,
//     readBook: false,
// };

// const book2 = {
//     title: "Front End Engineering",
//     author: "Steve J.",
//     pages: 326,
//     readBook: true
// };

// const book3 = {
//     title: "10 steps to make money",
//     author: "Matt Staight",
//     pages: 256,
//     readBook: false
// }



function Book(title, author, pages, readBook) {
    if(!new.target) {
        throw Error('You must use the new operator to call the Book Constructor')
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readBook = readBook;
    this.info = function() {
        return `${this.title}, ${this.author}, ${this.pages}, ${this.readBook}`;
    }
    };

const Book1 = new Book("10 steps to success", "Alex L", 324, false);
//console.log(`The author of ${Book1.title} is ${Book1.author}`);
// console.log();
// console.log(Book1);
console.log(Book1.info());
