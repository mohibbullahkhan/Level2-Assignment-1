// Problem 1 solution

const filterEvenNumbers = (numbers: number[]) => {
  return numbers.filter((num) => num % 2 === 0);
};

const result1 = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(result1);

// Problem 2 solution

const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};

const result2 = reverseString("typescript");
console.log(result2);

// Problem 3 solution

type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): "String" | "Number" => {
  if (typeof input === "string") {
    return "String";
  } else {
    return "Number";
  }
};

const result3a = checkType("Hello");
console.log(result3a);

// Problem 4 solution
const getProperty = <T, K extends keyof T>(obj: T, key: K) => {
  return obj[key];
};

const user = { id: 1, name: "John Doe", age: 21 };
console.log(getProperty(user, "name"));

// Problem 5 solution

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book) => {
  return {
    ...book,
    isRead: true,
  };
};

const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
};
const updatedBook = toggleReadStatus(myBook);
console.log(updatedBook);

// Problem 6 solution

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails() {
    return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`;
  }
}

const student = new Student("Alice", 20, "A");
console.log(student.getDetails());

// Problem 7 solution

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((num) => arr2.includes(num));
};

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
