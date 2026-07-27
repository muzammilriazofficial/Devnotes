import mongoose from "mongoose";
import { Language } from "../src/models/Language";
import { Note } from "../src/models/Note";
import { Project } from "../src/models/Project";
import { Library } from "../src/models/Library";

const MONGODB_URI = "mongodb+srv://muzamilriazthaheemmrt_db_user:gUUfYZjUbebkZoiU@cluster0.ihtmywb.mongodb.net/mywebsite";

const languages = [
  {
    name: "JavaScript",
    slug: "javascript",
    description: "The language of the web. Used for frontend, backend, and full-stack development.",
    icon: "javascript",
    color: "#f7df1e",
    category: "Languages",
  },
  {
    name: "Python",
    slug: "python",
    description: "A versatile language for web development, data science, AI, and automation.",
    icon: "python",
    color: "#3776ab",
    category: "Languages",
  },
  {
    name: "Java",
    slug: "java",
    description: "Enterprise-grade language for Android, web, and backend applications.",
    icon: "java",
    color: "#ed8b00",
    category: "Languages",
  },
  {
    name: "C++",
    slug: "cpp",
    description: "High-performance language for system programming, games, and embedded systems.",
    icon: "cpp",
    color: "#00599c",
    category: "Languages",
  },
  {
    name: "TypeScript",
    slug: "typescript",
    description: "JavaScript with static types. Built for large-scale applications.",
    icon: "typescript",
    color: "#3178c6",
    category: "Languages",
  },
  {
    name: "C#",
    slug: "csharp",
    description: "Microsoft's language for .NET, game development with Unity, and enterprise apps.",
    icon: "csharp",
    color: "#68217a",
    category: "Languages",
  },
  {
    name: "Go",
    slug: "go",
    description: "Fast, simple, and efficient. Built for cloud and network services.",
    icon: "go",
    color: "#00add8",
    category: "Languages",
  },
  {
    name: "Rust",
    slug: "rust",
    description: "Safe and fast systems programming without garbage collection.",
    icon: "rust",
    color: "#ce422b",
    category: "Languages",
  },
  {
    name: "PHP",
    slug: "php",
    description: "Server-side scripting for web development. Powers WordPress and Laravel.",
    icon: "php",
    color: "#777bb4",
    category: "Languages",
  },
  {
    name: "SQL",
    slug: "sql",
    description: "The standard language for managing and querying relational databases.",
    icon: "sql",
    color: "#336791",
    category: "Languages",
  },
  {
    name: "React",
    slug: "react",
    description: "React is a JavaScript library used for building user interfaces (UIs), especially for web applications. It was created by Meta (formerly Facebook) and is widely used for creating fast, interactive websites.",
    icon: "react",
    color: "#61dafb",
    category: "Frontend",
    parentLanguage: "javascript",
    type: "frontend-library",
  },
  {
    name: "Next.js",
    slug: "nextjs",
    description: "The React framework for production — SSR, API routes, and more.",
    icon: "nextjs",
    color: "#ffffff",
    category: "Frontend",
    parentLanguage: "javascript",
    type: "frontend-framework",
  },
  {
    name: "Tailwind CSS",
    slug: "tailwind",
    description: "Utility-first CSS framework for rapid UI development.",
    icon: "tailwind",
    color: "#06b6d4",
    category: "Frontend",
    parentLanguage: "javascript",
    type: "frontend-framework",
  },
  {
    name: "Node.js",
    slug: "nodejs",
    description: "JavaScript runtime built on Chrome's V8 engine for server-side development.",
    icon: "nodejs",
    color: "#339933",
    category: "Backend",
    parentLanguage: "javascript",
    type: "backend-framework",
  },
  {
    name: "Express.js",
    slug: "express",
    description: "Fast, minimal web framework for Node.js.",
    icon: "express",
    color: "#ffffff",
    category: "Backend",
    parentLanguage: "javascript",
    type: "backend-framework",
  },
  {
    name: "Django",
    slug: "django",
    description: "High-level Python web framework for rapid development.",
    icon: "django",
    color: "#092e20",
    category: "Backend",
    parentLanguage: "python",
    type: "backend-framework",
  },
  {
    name: "Flask",
    slug: "flask",
    description: "Lightweight Python micro web framework.",
    icon: "flask",
    color: "#ffffff",
    category: "Backend",
    parentLanguage: "python",
    type: "backend-framework",
  },
  {
    name: "MongoDB",
    slug: "mongodb",
    description: "NoSQL document database for modern applications.",
    icon: "mongodb",
    color: "#47a248",
    category: "Databases",
  },
  {
    name: "PostgreSQL",
    slug: "postgresql",
    description: "Advanced open-source relational database.",
    icon: "postgresql",
    color: "#336791",
    category: "Databases",
  },
  {
    name: "MySQL",
    slug: "mysql",
    description: "The world's most popular open-source relational database.",
    icon: "mysql",
    color: "#4479a1",
    category: "Databases",
  },
  {
    name: "Redis",
    slug: "redis",
    description: "In-memory data store used as database, cache, and message broker.",
    icon: "redis",
    color: "#dc382d",
    category: "Databases",
  },
  {
    name: "Docker",
    slug: "docker",
    description: "Platform for building, shipping, and running containerized applications.",
    icon: "docker",
    color: "#2496ed",
    category: "DevOps",
  },
  {
    name: "Git",
    slug: "git",
    description: "Distributed version control system for tracking code changes.",
    icon: "git",
    color: "#f05032",
    category: "DevOps",
  },
];

type NoteEntry = { title: string; slug: string; category: string; order: number; content: string };
type ProjectEntry = { title: string; slug: string; description: string; difficulty: string; content: string };
type LibraryEntry = { name: string; slug: string; description: string; category: string; order: number; website?: string; content: string };

const notes: Record<string, NoteEntry[]> = {
  javascript: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# JavaScript Installation & Setup

## Browser
JavaScript runs directly in the browser — no installation needed!

## Node.js
To run JavaScript outside the browser, install Node.js:

### Windows
1. Download from [nodejs.org](https://nodejs.org)
2. Run the installer
3. Verify: \`node --version\` and \`npm --version\`

### Using nvm (recommended)
\`\`\`bash
nvm install --lts
nvm use --lts
\`\`\`

## Your First Script
\`\`\`javascript
// hello.js
console.log("Hello, World!");
\`\`\`

Run it:
\`\`\`bash
node hello.js
\`\`\`

## Package Manager (npm)
\`\`\`bash
npm init -y          # Initialize project
npm install express  # Install a package
npm run dev          # Run dev script
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Declaring Variables
\`\`\`javascript
let name = "Alice";       // can be reassigned
const age = 25;           // cannot be reassigned
var oldWay = "avoid";     // function-scoped (avoid)
\`\`\`

## Data Types
\`\`\`javascript
// Primitives
let str = "Hello";        // String
let num = 42;             // Number
let big = 9007199254740991n; // BigInt
let bool = true;          // Boolean
let nothing = null;       // Null
let undef = undefined;    // Undefined
let sym = Symbol("id");   // Symbol

// Reference Types
let arr = [1, 2, 3];      // Array
let obj = { key: "val" }; // Object
let fn = () => {};        // Function
\`\`\`

## Type Checking
\`\`\`javascript
typeof "hello"   // "string"
typeof 42        // "number"
typeof true      // "boolean"
typeof undefined // "undefined"
typeof null      // "object" (historical bug)
Array.isArray([]) // true
\`\`\``,
    },
    {
      title: "Functions",
      slug: "functions",
      category: "basics",
      order: 2,
      content: `# Functions

## Function Declaration
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Arrow Functions
\`\`\`javascript
const greet = (name) => \`Hello, \${name}!\`;
const add = (a, b) => a + b;
\`\`\`

## Default Parameters
\`\`\`javascript
function greet(name = "World") {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Rest Parameters
\`\`\`javascript
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3); // 6
\`\`\`

## Closures
\`\`\`javascript
function counter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}
\`\`\``,
    },
    {
      title: "Arrays & Array Methods",
      slug: "arrays",
      category: "basics",
      order: 3,
      content: `# Arrays & Array Methods

## Creating Arrays
\`\`\`javascript
const arr = [1, 2, 3, 4, 5];
const from = Array.from("hello"); // ["h","e","l","l","o"]
\`\`\`

## Essential Methods
\`\`\`javascript
// map - transform each element
[1, 2, 3].map(x => x * 2);        // [2, 4, 6]

// filter - keep elements that pass test
[1, 2, 3, 4].filter(x => x % 2 === 0); // [2, 4]

// reduce - accumulate into single value
[1, 2, 3].reduce((acc, x) => acc + x, 0); // 6

// find - first matching element
[1, 2, 3].find(x => x > 1);       // 2

// some / every
[1, 2, 3].some(x => x > 2);       // true
[1, 2, 3].every(x => x > 0);      // true

// flat
[1, [2, [3]]].flat(Infinity);      // [1, 2, 3]
\`\`\``,
    },
    {
      title: "Objects & Destructuring",
      slug: "objects-destructuring",
      category: "basics",
      order: 4,
      content: `# Objects & Destructuring

## Object Basics
\`\`\`javascript
const person = {
  name: "Alice",
  age: 25,
  greet() {
    return \`Hi, I'm \${this.name}\`;
  },
};
\`\`\`

## Destructuring
\`\`\`javascript
const { name, age } = person;
const { name: n, age: a } = person; // rename
const { name, hobby = "coding" } = person; // default
\`\`\`

## Spread / Rest
\`\`\`javascript
const copy = { ...person, age: 26 };
const { name, ...rest } = person;
\`\`\`

## Optional Chaining
\`\`\`javascript
const street = person?.address?.street;
\`\`\`

## Object Methods
\`\`\`javascript
Object.keys(person);
Object.values(person);
Object.entries(person);
\`\`\``,
    },
    {
      title: "Promises & Async/Await",
      slug: "promises-async-await",
      category: "advanced",
      order: 5,
      content: `# Promises & Async/Await

## Promises
\`\`\`javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("done!"), 1000);
});

promise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log("cleanup"));
\`\`\`

## Async/Await
\`\`\`javascript
async function fetchData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed:", error);
  }
}
\`\`\`

## Parallel Requests
\`\`\`javascript
const [users, posts] = await Promise.all([
  fetch("/api/users").then(r => r.json()),
  fetch("/api/posts").then(r => r.json()),
]);
\`\`\``,
    },
    {
      title: "DOM Manipulation",
      slug: "dom-manipulation",
      category: "advanced",
      order: 6,
      content: `# DOM Manipulation

## Selecting Elements
\`\`\`javascript
document.getElementById("app");
document.querySelector(".card");
document.querySelectorAll("li");
\`\`\`

## Modifying Elements
\`\`\`javascript
element.textContent = "Hello";
element.innerHTML = "<b>Bold</b>";
element.style.color = "red";
element.classList.add("active");
element.classList.toggle("hidden");
\`\`\`

## Event Listeners
\`\`\`javascript
button.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Clicked!");
});

// Event delegation
document.body.addEventListener("click", (e) => {
  if (e.target.matches(".btn")) {
    console.log("Button clicked");
  }
});
\`\`\``,
    },
    {
      title: "Error Handling",
      slug: "error-handling",
      category: "advanced",
      order: 7,
      content: `# Error Handling

## Try/Catch
\`\`\`javascript
try {
  const data = JSON.parse(invalidJson);
} catch (error) {
  console.error("Parse error:", error.message);
} finally {
  console.log("Always runs");
}
\`\`\`

## Custom Errors
\`\`\`javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

throw new ValidationError("Invalid email", "email");
\`\`\`

## Error Handling Pattern
\`\`\`javascript
async function safeFetch(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return [await res.json(), null];
  } catch (error) {
    return [null, error];
  }
}

const [data, error] = await safeFetch("/api/users");
\`\`\``,
    },
    {
      title: "Modules & ES6 Imports",
      slug: "modules",
      category: "basics",
      order: 8,
      content: `# Modules & ES6 Imports

## Exporting
\`\`\`javascript
// Named export
export const name = "Alice";
export function greet() { return "Hi"; }

// Default export
export default class User { ... }
\`\`\`

## Importing
\`\`\`javascript
import { name, greet } from "./utils.js";
import User from "./user.js";
import * as utils from "./utils.js";
\`\`\`

## Dynamic Import
\`\`\`javascript
const module = await import("./heavy-module.js");
module.doSomething();
\`\`\`

## CommonJS (Node.js)
\`\`\`javascript
const express = require("express");
module.exports = { myFunction };
\`\`\``,
    },
  ],
  python: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Python Installation & Setup

## Windows
1. Download from [python.org](https://python.org)
2. Check "Add Python to PATH" during install
3. Verify: \`python --version\`

## macOS
\`\`\`bash
brew install python3
\`\`\`

## Linux
\`\`\`bash
sudo apt update
sudo apt install python3 python3-pip
\`\`\`

## Virtual Environment
\`\`\`bash
python -m venv venv
venv\\Scripts\\activate     # Windows
source venv/bin/activate   # macOS/Linux
\`\`\`

## Your First Script
\`\`\`python
print("Hello, World!")
\`\`\`

Run it:
\`\`\`bash
python hello.py
\`\`\`

## Package Manager (pip)
\`\`\`bash
pip install flask
pip install -r requirements.txt
pip freeze > requirements.txt
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Variables
\`\`\`python
name = "Alice"
age = 25
height = 5.9
is_student = True
\`\`\`

## Data Types
\`\`\`python
# Strings
s1 = "Hello"
s2 = f"Hello, {name}!"  # f-string

# Numbers
int_num = 42
float_num = 3.14

# Collections
my_list = [1, 2, 3]          # List (mutable)
my_tuple = (1, 2, 3)         # Tuple (immutable)
my_set = {1, 2, 3}           # Set (unique)
my_dict = {"key": "value"}   # Dictionary
\`\`\`

## Type Checking
\`\`\`python
type("hello")    # <class 'str'>
isinstance(42, int)  # True
\`\`\``,
    },
    {
      title: "Control Flow",
      slug: "control-flow",
      category: "basics",
      order: 2,
      content: `# Control Flow

## If/Elif/Else
\`\`\`python
age = 18
if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")
\`\`\`

## For Loops
\`\`\`python
for i in range(5):
    print(i)

for index, value in enumerate(["a", "b", "c"]):
    print(f"{index}: {value}")
\`\`\`

## While Loops
\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

## List Comprehensions
\`\`\`python
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
\`\`\``,
    },
    {
      title: "Functions",
      slug: "functions",
      category: "basics",
      order: 3,
      content: `# Functions

## Basic Function
\`\`\`python
def greet(name):
    return f"Hello, {name}!"
\`\`\`

## *args and **kwargs
\`\`\`python
def func(*args, **kwargs):
    print(args)    # tuple
    print(kwargs)  # dict
\`\`\`

## Lambda
\`\`\`python
square = lambda x: x ** 2
\`\`\`

## Decorators
\`\`\`python
def timer(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.time()-start:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    import time
    time.sleep(1)
\`\`\``,
    },
    {
      title: "Classes & OOP",
      slug: "classes-oop",
      category: "advanced",
      order: 4,
      content: `# Classes & OOP

## Basic Class
\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        return f"{self.name} says Woof!"
\`\`\`

## Inheritance
\`\`\`python
class Animal:
    def speak(self):
        raise NotImplementedError

class Cat(Animal):
    def speak(self):
        return "Meow!"
\`\`\`

## Dataclasses
\`\`\`python
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float
\`\`\``,
    },
    {
      title: "File I/O",
      slug: "file-io",
      category: "basics",
      order: 5,
      content: `# File I/O

## Reading Files
\`\`\`python
with open("file.txt", "r") as f:
    content = f.read()
    lines = f.readlines()
\`\`\`

## Writing Files
\`\`\`python
with open("file.txt", "w") as f:
    f.write("Hello, World!")
\`\`\`

## Working with CSV
\`\`\`python
import csv

with open("data.csv", "r") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"])
\`\`\`

## Working with JSON
\`\`\`python
import json

data = {"name": "Alice", "age": 25}
with open("data.json", "w") as f:
    json.dump(data, f)

with open("data.json", "r") as f:
    loaded = json.load(f)
\`\`\``,
    },
  ],
  java: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Java Installation & Setup

## Install JDK
1. Download from [oracle.com](https://www.oracle.com/java/technologies/downloads/) or use OpenJDK
2. Set JAVA_HOME environment variable
3. Verify: \`java -version\` and \`javac -version\`

## Using SDKMAN (recommended)
\`\`\`bash
sdk install java 21.0.2-tem
sdk use java 21.0.2-tem
\`\`\`

## Your First Program
\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

Compile and run:
\`\`\`bash
javac HelloWorld.java
java HelloWorld
\`\`\`

## Build Tools
- **Maven** — \`pom.xml\` for dependencies
- **Gradle** — \`build.gradle\` (more flexible)

\`\`\`bash
mvn compile
mvn exec:java
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Primitive Types
\`\`\`java
int age = 25;
double price = 19.99;
char grade = 'A';
boolean isActive = true;
long bigNum = 9000000000L;
float pi = 3.14f;
byte b = 127;
short s = 32000;
\`\`\`

## Reference Types
\`\`\`java
String name = "Alice";
int[] numbers = {1, 2, 3};
Object obj = new Object();
\`\`\`

## Type Casting
\`\`\`java
// Widening (automatic)
int x = 10;
double y = x;

// Narrowing (explicit)
double d = 9.78;
int i = (int) d;
\`\`\`

## Constants
\`\`\`java
final double PI = 3.14159;
\`\`\``,
    },
    {
      title: "OOP Concepts",
      slug: "oop-concepts",
      category: "basics",
      order: 2,
      content: `# OOP Concepts

## Classes & Objects
\`\`\`java
public class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
\`\`\`

## Inheritance
\`\`\`java
public class Student extends Person {
    private String school;

    public Student(String name, int age, String school) {
        super(name, age);
        this.school = school;
    }
}
\`\`\`

## Interfaces
\`\`\`java
public interface Drawable {
    void draw();
    default void hide() { System.out.println("Hidden"); }
}

public class Circle implements Drawable {
    public void draw() { System.out.println("Drawing circle"); }
}
\`\`\`

## Abstract Classes
\`\`\`java
public abstract class Shape {
    public abstract double area();

    public void describe() {
        System.out.println("Area: " + area());
    }
}
\`\`\``,
    },
    {
      title: "Collections Framework",
      slug: "collections",
      category: "advanced",
      order: 3,
      content: `# Collections Framework

## Lists
\`\`\`java
import java.util.*;

List<String> names = new ArrayList<>();
names.add("Alice");
names.add("Bob");
names.get(0);        // "Alice"
names.remove("Bob");
\`\`\`

## Maps
\`\`\`java
Map<String, Integer> ages = new HashMap<>();
ages.put("Alice", 25);
ages.get("Alice");   // 25
ages.containsKey("Bob"); // false
\`\`\`

## Sets
\`\`\`java
Set<Integer> numbers = new HashSet<>();
numbers.add(1);
numbers.add(1); // duplicate, ignored
\`\`\`

## Iterating
\`\`\`java
for (String name : names) {
    System.out.println(name);
}

names.forEach(name -> System.out.println(name));
\`\`\`

## Streams
\`\`\`java
List<String> result = names.stream()
    .filter(name -> name.startsWith("A"))
    .map(String::toUpperCase)
    .collect(Collectors.toList());
\`\`\``,
    },
    {
      title: "Exception Handling",
      slug: "exception-handling",
      category: "advanced",
      order: 4,
      content: `# Exception Handling

## Try/Catch
\`\`\`java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Always runs");
}
\`\`\`

## Custom Exceptions
\`\`\`java
public class ValidationException extends Exception {
    private String field;

    public ValidationException(String message, String field) {
        super(message);
        this.field = field;
    }
}
\`\`\`

## Multi-Catch
\`\`\`java
try {
    // code
} catch (IOException | SQLException e) {
    e.printStackTrace();
}
\`\`\`

## Try-With-Resources
\`\`\`java
try (BufferedReader br = new BufferedReader(new FileReader("file.txt"))) {
    String line = br.readLine();
}
\`\`\``,
    },
  ],
  cpp: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# C++ Installation & Setup

## Windows
1. Install [Visual Studio](https://visualstudio.microsoft.com/) with C++ workload
2. Or install MinGW/GCC from [msys2.org](https://www.msys2.org/)

## macOS
\`\`\`bash
xcode-select --install
\`\`\`

## Linux
\`\`\`bash
sudo apt update
sudo apt install build-essential
\`\`\`

## Your First Program
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
\`\`\`

Compile and run:
\`\`\`bash
g++ -o hello hello.cpp
./hello
\`\`\`

## CMake (build system)
\`\`\`cmake
cmake_minimum_required(VERSION 3.10)
project(MyProject)
add_executable(main main.cpp)
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Primitive Types
\`\`\`cpp
int age = 25;
double price = 19.99;
char grade = 'A';
bool isActive = true;
float pi = 3.14f;
long long bigNum = 9000000000LL;
\`\`\`

## Strings
\`\`\`cpp
#include <string>
std::string name = "Alice";
std::string greeting = "Hello " + name;
\`\`\`

## Constants
\`\`\`cpp
const double PI = 3.14159;
constexpr int MAX = 100;
\`\`\`

## Auto (type inference)
\`\`\`cpp
auto x = 42;        // int
auto pi = 3.14;     // double
auto name = "Alice"; // const char*
\`\`\``,
    },
    {
      title: "Functions & Lambdas",
      slug: "functions-lambdas",
      category: "basics",
      order: 2,
      content: `# Functions & Lambdas

## Functions
\`\`\`cpp
int add(int a, int b) {
    return a + b;
}

// Default parameters
void greet(std::string name = "World") {
    std::cout << "Hello, " << name << std::endl;
}
\`\`\`

## Pass by Reference
\`\`\`cpp
void increment(int& value) {
    value++;
}

int x = 5;
increment(x); // x is now 6
\`\`\`

## Lambdas
\`\`\`cpp
auto add = [](int a, int b) { return a + b; };
auto multiply = [](int a, int b) { return a * b; };

// With capture
int factor = 10;
auto scale = [factor](int x) { return x * factor; };
\`\`\`

## Function Pointers
\`\`\`cpp
int (*funcPtr)(int, int) = add;
int result = funcPtr(2, 3);
\`\`\``,
    },
    {
      title: "STL Containers & Algorithms",
      slug: "stl-containers",
      category: "advanced",
      order: 3,
      content: `# STL Containers & Algorithms

## Vector
\`\`\`cpp
#include <vector>
std::vector<int> nums = {1, 2, 3, 4, 5};
nums.push_back(6);
nums[0];       // 1
nums.size();   // 6
\`\`\`

## Map
\`\`\`cpp
#include <map>
std::map<std::string, int> ages;
ages["Alice"] = 25;
ages["Bob"] = 30;
ages.find("Alice") != ages.end(); // true
\`\`\`

## Set
\`\`\`cpp
#include <set>
std::set<int> numbers = {1, 2, 3, 4, 5};
numbers.insert(6);
numbers.count(3); // 1 (exists)
\`\`\`

## Algorithms
\`\`\`cpp
#include <algorithm>
std::vector<int> v = {3, 1, 4, 1, 5};

std::sort(v.begin(), v.end());
auto it = std::find(v.begin(), v.end(), 4);
bool found = std::binary_search(v.begin(), v.end(), 4);
\`\`\``,
    },
    {
      title: "Pointers & Memory",
      slug: "pointers-memory",
      category: "advanced",
      order: 4,
      content: `# Pointers & Memory

## Pointers
\`\`\`cpp
int x = 42;
int* ptr = &x;     // pointer to x
*ptr = 100;        // x is now 100
\`\`\`

## Dynamic Memory
\`\`\`cpp
// Allocate
int* arr = new int[10];
int* num = new int(42);

// Deallocate
delete[] arr;
delete num;
\`\`\`

## Smart Pointers (modern C++)
\`\`\`cpp
#include <memory>

// Unique pointer (automatic cleanup)
auto ptr = std::make_unique<int>(42);

// Shared pointer (reference counted)
auto shared = std::make_shared<std::string>("Hello");
\`\`\`

## References
\`\`\`cpp
int x = 10;
int& ref = x;   // reference (alias)
ref = 20;       // x is now 20
\`\`\``,
    },
  ],
  typescript: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# TypeScript Installation & Setup

## Install
\`\`\`bash
npm install -g typescript
tsc --version
\`\`\`

## Your First File
\`\`\`typescript
// hello.ts
const message: string = "Hello, World!";
console.log(message);
\`\`\`

Compile and run:
\`\`\`bash
tsc hello.ts
node hello.js
\`\`\`

## tsconfig.json
\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src"
  }
}
\`\`\`

## With Node.js
\`\`\`bash
npm install ts-node
npx ts-node hello.ts
\`\`\``,
    },
    {
      title: "Types & Interfaces",
      slug: "types-interfaces",
      category: "basics",
      order: 1,
      content: `# Types & Interfaces

## Basic Types
\`\`\`typescript
let name: string = "Alice";
let age: number = 25;
let isActive: boolean = true;
let items: string[] = ["a", "b"];
\`\`\`

## Interfaces
\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;        // optional
  readonly id: number; // read-only
}
\`\`\`

## Type Aliases
\`\`\`typescript
type Status = "active" | "inactive" | "pending";
type Point = { x: number; y: number };
\`\`\`

## Generics
\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

interface ApiResponse<T> {
  data: T;
  status: number;
}
\`\`\`

## Utility Types
\`\`\`typescript
type Partial<T> = { [K in keyof T]?: T[K] };
type Required<T> = { [K in keyof T]-?: T[K] };
type Pick<T, K> = { [P in K]: T[P] };
type Omit<T, K> = Pick<T, Exclude<keyof T, K>>;
\`\`\``,
    },
    {
      title: "Functions & Overloads",
      slug: "functions-overloads",
      category: "basics",
      order: 2,
      content: `# Functions & Overloads

## Typed Functions
\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

const greet = (name: string): string => \`Hello, \${name}\`;
\`\`\`

## Optional & Default Params
\`\`\`typescript
function greet(name: string, greeting = "Hello"): string {
  return \`\${greeting}, \${name}\`;
}
\`\`\`

## Rest Params
\`\`\`typescript
function sum(...numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}
\`\`\`

## Function Types
\`\`\`typescript
type Callback = (data: string) => void;
type AsyncFn<T> = () => Promise<T>;
\`\`\`

## Overloads
\`\`\`typescript
function format(input: string): string;
function format(input: number): string;
function format(input: string | number): string {
  return typeof input === "string" ? input : input.toString();
}
\`\`\``,
    },
    {
      title: "Advanced Types",
      slug: "advanced-types",
      category: "advanced",
      order: 3,
      content: `# Advanced Types

## Unions & Intersections
\`\`\`typescript
type StringOrNumber = string | number;
type Admin = User & { role: "admin" };
\`\`\`

## Type Guards
\`\`\`typescript
function isString(val: unknown): val is string {
  return typeof val === "string";
}
\`\`\`

## Mapped Types
\`\`\`typescript
type Readonly<T> = { readonly [K in keyof T]: T[K] };
type Optional<T> = { [K in keyof T]?: T[K] };
\`\`\`

## Conditional Types
\`\`\`typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"hello">; // true
\`\`\`

## Template Literal Types
\`\`\`typescript
type EventName = \`on\${Capitalize<string>}\`;
type Handler = \`\${string}Handler\`;
\`\`\``,
    },
  ],
  csharp: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# C# Installation & Setup

## Install .NET SDK
1. Download from [dotnet.microsoft.com](https://dotnet.microsoft.com/download)
2. Verify: \`dotnet --version\`

## Create Project
\`\`\`bash
dotnet new console -n MyApp
cd MyApp
dotnet run
\`\`\`

## Your First Program
\`\`\`csharp
using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hello, World!");
    }
}
\`\`\`

## Top-Level Statements (C# 9+)
\`\`\`csharp
Console.WriteLine("Hello, World!");
\`\`\`

## Project File
\`\`\`xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
  </PropertyGroup>
</Project>
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Value Types
\`\`\`csharp
int age = 25;
double price = 19.99;
char grade = 'A';
bool isActive = true;
decimal money = 100.50m;
\`\`\`

## Reference Types
\`\`\`csharp
string name = "Alice";
int[] numbers = { 1, 2, 3 };
object obj = new object();
\`\`\`

## Collections
\`\`\`csharp
var list = new List<int> { 1, 2, 3 };
var dict = new Dictionary<string, int> { { "Alice", 25 } };
\`\`\`

## Nullability
\`\`\`csharp
string? name = null;  // nullable
int length = name?.Length ?? 0;  // null coalescing
\`\`\`

## Type Inference
\`\`\`csharp
var x = 42;          // int
var name = "Alice";  // string
\`\`\``,
    },
    {
      title: "OOP in C#",
      slug: "oop-csharp",
      category: "basics",
      order: 2,
      content: `# OOP in C#

## Classes
\`\`\`csharp
public class Person {
    public string Name { get; set; }
    public int Age { get; set; }

    public Person(string name, int age) {
        Name = name;
        Age = age;
    }

    public string Greet() => \`Hello, I'm \${Name}\`;
}
\`\`\`

## Inheritance
\`\`\`csharp
public class Student : Person {
    public string School { get; set; }

    public Student(string name, int age, string school)
        : base(name, age) {
        School = school;
    }
}
\`\`\`

## Interfaces
\`\`\`csharp
public interface IAnimal {
    string Name { get; }
    void Speak();
}

public class Dog : IAnimal {
    public string Name { get; set; }
    public void Speak() => Console.WriteLine("Woof!");
}
\`\`\`

## Records (immutable data)
\`\`\`csharp
public record Point(double X, double Y);
var p1 = new Point(1, 2);
var p2 = p1 with { X = 3 };
\`\`\``,
    },
    {
      title: "LINQ & Async",
      slug: "linq-async",
      category: "advanced",
      order: 3,
      content: `# LINQ & Async

## LINQ
\`\`\`csharp
using System.Linq;

var numbers = new[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

var evens = numbers.Where(n => n % 2 == 0);
var doubled = numbers.Select(n => n * 2);
var sum = numbers.Sum();
var first = numbers.First(n => n > 5);

// Chaining
var result = numbers
    .Where(n => n % 2 == 0)
    .Select(n => n * n)
    .OrderByDescending(n => n)
    .ToList();
\`\`\`

## Async/Await
\`\`\`csharp
public async Task<string> FetchDataAsync() {
    using var client = new HttpClient();
    return await client.GetStringAsync("https://api.example.com");
}

// Parallel
var tasks = urls.Select(url => client.GetStringAsync(url));
var results = await Task.WhenAll(tasks);
\`\`\`

## Pattern Matching
\`\`\`csharp
var result = obj switch {
    int n when n > 0 => "positive",
    int n when n < 0 => "negative",
    int => "zero",
    string s => s,
    _ => "unknown"
};
\`\`\``,
    },
  ],
  go: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Go Installation & Setup

## Install
1. Download from [go.dev](https://go.dev/dl/)
2. Verify: \`go version\`

## Your First Program
\`\`\`go
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
\`\`\`

Run it:
\`\`\`bash
go run hello.go
\`\`\`

## Module Init
\`\`\`bash
go mod init myproject
go mod tidy
\`\`\`

## Build
\`\`\`bash
go build -o myapp
./myapp
\`\`\`

## Project Structure
\`\`\`
myproject/
  go.mod
  main.go
  internal/
    handler/
  pkg/
\`\`\``,
    },
    {
      title: "Variables & Types",
      slug: "variables-types",
      category: "basics",
      order: 1,
      content: `# Variables & Types

## Variables
\`\`\`go
var name string = "Alice"
var age = 25            // type inferred
score := 100            // short declaration
\`\`\`

## Basic Types
\`\`\`go
var b bool = true
var i int = 42
var f float64 = 3.14
var s string = "hello"
\`\`\`

## Constants
\`\`\`go
const Pi = 3.14159
const (
    StatusOK = 200
    StatusNotFound = 404
)
\`\`\`

## Arrays & Slices
\`\`\`go
arr := [3]int{1, 2, 3}
slice := []int{1, 2, 3, 4, 5}
slice = append(slice, 6)
\`\`\`

## Maps
\`\`\`go
ages := map[string]int{
    "Alice": 25,
    "Bob":   30,
}
delete(ages, "Bob")
\`\`\``,
    },
    {
      title: "Functions & Goroutines",
      slug: "functions-goroutines",
      category: "basics",
      order: 2,
      content: `# Functions & Goroutines

## Functions
\`\`\`go
func add(a, b int) int {
    return a + b
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}
\`\`\`

## Goroutines (concurrency)
\`\`\`go
go func() {
    fmt.Println("Running in background")
}()

// WaitGroup
var wg sync.WaitGroup
wg.Add(2)
go func() { defer wg.Done(); fmt.Println("Task 1") }()
go func() { defer wg.Done(); fmt.Println("Task 2") }()
wg.Wait()
\`\`\`

## Channels
\`\`\`go
ch := make(chan string)
go func() { ch <- "Hello" }()
msg := <-ch

// Buffered channel
ch := make(chan int, 10)
\`\`\``,
    },
    {
      title: "Structs & Interfaces",
      slug: "structs-interfaces",
      category: "advanced",
      order: 3,
      content: `# Structs & Interfaces

## Structs
\`\`\`go
type Person struct {
    Name string
    Age  int
}

func (p Person) Greet() string {
    return "Hello, " + p.Name
}

p := Person{Name: "Alice", Age: 25}
\`\`\`

## Interfaces
\`\`\`go
type Writer interface {
    Write([]byte) (int, error)
}

// Implicit implementation
type ConsoleWriter struct{}

func (cw ConsoleWriter) Write(data []byte) (int, error) {
    return fmt.Print(string(data))
}
\`\`\`

## Error Handling
\`\`\`go
result, err := doSomething()
if err != nil {
    log.Fatal(err)
}
\`\`\`

## Defer
\`\`\`go
func readFile(filename string) error {
    f, err := os.Open(filename)
    if err != nil {
        return err
    }
    defer f.Close()
    // process file
}
\`\`\``,
    },
  ],
  rust: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Rust Installation & Setup

## Install
\`\`\`bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
\`\`\`

Verify: \`rustc --version\`

## Your First Program
\`\`\`rust
fn main() {
    println!("Hello, World!");
}
\`\`\`

Run it:
\`\`\`bash
rustc main.rs
./main
\`\`\`

## Cargo (package manager & build tool)
\`\`\`bash
cargo new myproject
cd myproject
cargo run
cargo build --release
\`\`\`

## Cargo.toml
\`\`\`toml
[package]
name = "myproject"
version = "0.1.0"
edition = "2021"

[dependencies]
serde = { version = "1", features = ["derive"] }
\`\`\``,
    },
    {
      title: "Variables & Ownership",
      slug: "variables-ownership",
      category: "basics",
      order: 1,
      content: `# Variables & Ownership

## Variables
\`\`\`rust
let name = "Alice";          // immutable
let mut age = 25;            // mutable
let x: i32 = 42;            // type annotation
const MAX: i32 = 100;       // constant
\`\`\`

## Ownership Rules
1. Each value has one owner
2. Only one owner at a time
3. Value is dropped when owner goes out of scope

\`\`\`rust
let s1 = String::from("hello");
let s2 = s1;  // s1 is moved, no longer valid

let s3 = s2.clone();  // deep copy
\`\`\`

## Borrowing
\`\`\`rust
fn greet(name: &String) {  // borrowed
    println!("Hello, {}", name);
}

let s = String::from("hello");
greet(&s);  // pass reference
\`\`\`

## Slices
\`\`\`rust
let s = String::from("hello world");
let hello = &s[0..5];
let world = &s[6..11];
\`\`\``,
    },
    {
      title: "Structs & Enums",
      slug: "structs-enums",
      category: "basics",
      order: 2,
      content: `# Structs & Enums

## Structs
\`\`\`rust
struct Person {
    name: String,
    age: u32,
}

impl Person {
    fn new(name: &str, age: u32) -> Self {
        Person { name: name.to_string(), age }
    }

    fn greet(&self) -> String {
        format!("Hi, I'm {}", self.name)
    }
}
\`\`\`

## Enums
\`\`\`rust
enum Direction {
    North,
    South,
    East,
    West,
}

enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
}
\`\`\`

## Pattern Matching
\`\`\`rust
match message {
    Message::Quit => println!("Quit"),
    Message::Move { x, y } => println!("Move to {}, {}", x, y),
    Message::Write(text) => println!("Text: {}", text),
}
\`\`\``,
    },
    {
      title: "Error Handling & Traits",
      slug: "error-handling-traits",
      category: "advanced",
      order: 3,
      content: `# Error Handling & Traits

## Result Type
\`\`\`rust
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("Division by zero".to_string())
    } else {
        Ok(a / b)
    }
}

match divide(10.0, 2.0) {
    Ok(result) => println!("Result: {}", result),
    Err(e) => println!("Error: {}", e),
}
\`\`\`

## ? Operator
\`\`\`rust
fn read_file(path: &str) -> Result<String, io::Error> {
    let content = fs::read_to_string(path)?;
    Ok(content)
}
\`\`\`

## Traits
\`\`\`rust
trait Summary {
    fn summarize(&self) -> String;

    fn preview(&self) -> String {
        format!("{}...", &self.summarize()[..20])
    }
}

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("{}, by {}", self.title, self.author)
    }
}
\`\`\``,
    },
  ],
  php: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# PHP Installation & Setup

## Windows
1. Download from [php.net](https://www.php.net/downloads.php)
2. Add PHP to PATH
3. Verify: \`php --version\`

## macOS
\`\`\`bash
brew install php
\`\`\`

## Linux
\`\`\`bash
sudo apt update
sudo apt install php php-cli php-mbstring php-xml
\`\`\`

## Your First Script
\`\`\`php
<?php
echo "Hello, World!";
?>
\`\`\`

Run it:
\`\`\`bash
php hello.php
\`\`\`

## Built-in Server
\`\`\`bash
php -S localhost:8000
\`\`\`

## Composer (package manager)
\`\`\`bash
composer init
composer require guzzlehttp/guzzle
\`\`\``,
    },
    {
      title: "Variables & Data Types",
      slug: "variables-data-types",
      category: "basics",
      order: 1,
      content: `# Variables & Data Types

## Variables
\`\`\`php
$name = "Alice";     // strings
$age = 25;           // integers
$price = 19.99;      // floats
$isActive = true;    // booleans
$nothing = null;     // null
\`\`\`

## Arrays
\`\`\`php
// Indexed array
$fruits = ["apple", "banana", "cherry"];

// Associative array
$person = ["name" => "Alice", "age" => 25];

// Multidimensional
$matrix = [[1, 2], [3, 4]];
\`\`\`

## String Interpolation
\`\`\`php
$name = "Alice";
echo "Hello, $name!";
echo "Hello, {$name}!";
\`\`\`

## Type Juggling
\`\`\`php
$var = "10";
$result = $var + 5;  // 15 (auto-cast)

// Strict comparison
"10" == 10   // true (loose)
"10" === 10  // false (strict)
\`\`\``,
    },
    {
      title: "Functions & Classes",
      slug: "functions-classes",
      category: "basics",
      order: 2,
      content: `# Functions & Classes

## Functions
\`\`\`php
function greet(string $name): string {
    return "Hello, $name!";
}

// Default parameters
function greet(string $name = "World"): string {
    return "Hello, $name!";
}
\`\`\`

## Arrow Functions
\`\`\`php
$add = fn($a, $b) => $a + $b;
$double = fn($n) => $n * 2;
\`\`\`

## Classes
\`\`\`php
class Person {
    private string $name;
    private int $age;

    public function __construct(string $name, int $age) {
        $this->name = $name;
        $this->age = $age;
    }

    public function greet(): string {
        return "Hi, I'm {$this->name}";
    }
}
\`\`\`

## Inheritance
\`\`\`php
class Student extends Person {
    public function __construct(string $name, int $age, private string $school) {
        parent::__construct($name, $age);
    }
}
\`\`\``,
    },
    {
      title: "PHP 8 Features",
      slug: "php8-features",
      category: "advanced",
      order: 3,
      content: `# PHP 8 Features

## Named Arguments
\`\`\`php
function createUser(string $name, int $age, string $email) { ... }

createUser(name: "Alice", age: 25, email: "alice@example.com");
\`\`\`

## Match Expression
\`\`\`php
$result = match($status) {
    200 => "OK",
    404 => "Not Found",
    500 => "Server Error",
    default => "Unknown",
};
\`\`\`

## Null Safe Operator
\`\`\`php
$country = $user?->address?->country;
\`\`\`

## Enums
\`\`\`php
enum Status: string {
    case Active = "active";
    case Inactive = "inactive";

    public function label(): string {
        return match($this) {
            self::Active => "Active",
            self::Inactive => "Inactive",
        };
    }
}
\`\`\`

## Fibers (lightweight coroutines)
\`\`\`php
$fiber = new Fiber(function(): void {
    $value = Fiber::suspend("first");
    echo "Received: $value";
});

$first = $fiber->start();
$fiber->resume("hello");
\`\`\``,
    },
  ],
  sql: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# SQL Installation & Setup

## MySQL
\`\`\`bash
# Windows: Download from dev.mysql.com
# Linux
sudo apt install mysql-server
sudo mysql_secure_installation

# Connect
mysql -u root -p
\`\`\`

## PostgreSQL
\`\`\`bash
# Windows: Download from postgresql.org
# Linux
sudo apt install postgresql postgresql-contrib
sudo -u postgres psql
\`\`\`

## SQLite (no install needed)
\`\`\`bash
sqlite3 mydb.db
\`\`\`

## Online
- [db-fiddle.com](https://www.db-fiddle.com)
- [sqlfiddle.com](http://sqlfiddle.com)
- [sqliteonline.com](https://sqliteonline.com)

## Your First Query
\`\`\`sql
SELECT 'Hello, World!';
\`\`\``,
    },
    {
      title: "CRUD Operations",
      slug: "crud-operations",
      category: "basics",
      order: 1,
      content: `# CRUD Operations

## Create Table
\`\`\`sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    age INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

## INSERT
\`\`\`sql
INSERT INTO users (name, email, age)
VALUES ('Alice', 'alice@example.com', 25);

INSERT INTO users (name, email, age) VALUES
('Bob', 'bob@example.com', 30),
('Charlie', 'charlie@example.com', 35);
\`\`\`

## SELECT
\`\`\`sql
SELECT * FROM users;
SELECT name, email FROM users WHERE age > 25;
SELECT * FROM users ORDER BY name ASC;
SELECT * FROM users LIMIT 10 OFFSET 20;
\`\`\`

## UPDATE
\`\`\`sql
UPDATE users SET age = 26 WHERE name = 'Alice';
\`\`\`

## DELETE
\`\`\`sql
DELETE FROM users WHERE id = 1;
\`\`\``,
    },
    {
      title: "Joins & Relationships",
      slug: "joins-relationships",
      category: "basics",
      order: 2,
      content: `# Joins & Relationships

## Table Relationships
\`\`\`sql
CREATE TABLE posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
\`\`\`

## INNER JOIN
\`\`\`sql
SELECT users.name, posts.title
FROM users
INNER JOIN posts ON users.id = posts.user_id;
\`\`\`

## LEFT JOIN
\`\`\`sql
SELECT users.name, posts.title
FROM users
LEFT JOIN posts ON users.id = posts.user_id;
\`\`\`

## RIGHT JOIN
\`\`\`sql
SELECT users.name, posts.title
FROM users
RIGHT JOIN posts ON users.id = posts.user_id;
\`\`\`

## Multiple Tables
\`\`\`sql
SELECT u.name, p.title, c.content
FROM users u
INNER JOIN posts p ON u.id = p.user_id
INNER JOIN comments c ON p.id = c.post_id;
\`\`\``,
    },
    {
      title: "Aggregation & Indexing",
      slug: "aggregation-indexing",
      category: "advanced",
      order: 3,
      content: `# Aggregation & Indexing

## Aggregate Functions
\`\`\`sql
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT MAX(age), MIN(age) FROM users;
SELECT SUM(salary) FROM employees;
\`\`\`

## GROUP BY
\`\`\`sql
SELECT department, COUNT(*) as count
FROM employees
GROUP BY department;

SELECT department, AVG(salary) as avg_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000;
\`\`\`

## Subqueries
\`\`\`sql
SELECT * FROM users
WHERE id IN (SELECT user_id FROM posts);

SELECT * FROM users
WHERE age > (SELECT AVG(age) FROM users);
\`\`\`

## Indexes
\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_name_age ON users(name, age);
DROP INDEX idx_users_email ON users;
\`\`\`

## Performance
\`\`\`sql
EXPLAIN SELECT * FROM users WHERE email = 'alice@example.com';
\`\`\``,
    },
    {
      title: "Stored Procedures & Views",
      slug: "stored-procedures-views",
      category: "advanced",
      order: 4,
      content: `# Stored Procedures & Views

## Stored Procedures
\`\`\`sql
DELIMITER //
CREATE PROCEDURE GetUsersByAge(IN min_age INT)
BEGIN
    SELECT * FROM users WHERE age >= min_age;
END //
DELIMITER ;

CALL GetUsersByAge(25);
\`\`\`

## Functions
\`\`\`sql
CREATE FUNCTION CalculateAge(birth_date DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, birth_date, CURDATE());
END;

SELECT name, CalculateAge(birth_date) AS age FROM users;
\`\`\`

## Views
\`\`\`sql
CREATE VIEW active_users AS
SELECT id, name, email
FROM users
WHERE status = 'active';

SELECT * FROM active_users;
\`\`\`

## Transactions
\`\`\`sql
START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;

-- or rollback
ROLLBACK;
\`\`\``,
    },
  ],
  react: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# React Installation & Setup

## Prerequisites
- [Node.js](https://nodejs.org) version 18 or higher
- A code editor (VS Code recommended)

Verify Node.js is installed:
\`\`\`bash
node --version
npm --version
\`\`\`

## Method 1: Vite (Recommended)
Vite is fast, modern, and the recommended way to start a React project.

\`\`\`bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
\`\`\`

This creates a React + TypeScript project. For JavaScript only:
\`\`\`bash
npm create vite@latest my-app -- --template react
\`\`\`

## Method 2: Create React App (Legacy)
The classic way, though no longer recommended for new projects:
\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Method 3: Next.js (Full-Stack)
If you need SSR, routing, and API routes:
\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## Method 4: Manual Setup
\`\`\`bash
mkdir my-app && cd my-app
npm init -y
npm install react react-dom
npm install -D typescript @types/react @types/react-dom vite @vitejs/plugin-react
\`\`\`

Create \`vite.config.ts\`:
\`\`\`typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
\`\`\`

Create \`index.html\`:
\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
\`\`\`

Create \`src/main.tsx\`:
\`\`\`tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
\`\`\`

Create \`src/App.tsx\`:
\`\`\`tsx
function App() {
  return <h1>Hello, React!</h1>
}

export default App
\`\`\`

## Project Structure
\`\`\`
my-app/
  src/
    components/
    App.tsx
    main.tsx
    index.css
  index.html
  package.json
  vite.config.ts
  tsconfig.json
\`\`\`

## Available Scripts
\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run linter
\`\`\`

## Popular Libraries to Install
\`\`\`bash
# Routing
npm install react-router-dom

# State Management
npm install zustand
npm install @reduxjs/toolkit react-redux

# Styling
npm install tailwindcss @tailwindcss/vite
npm install styled-components

# Data Fetching
npm install @tanstack/react-query
npm install axios

# UI Components
npm install @radix-ui/react-dialog
npm install lucide-react
\`\`\``,
    },
    {
      title: "Basic Concepts of React",
      slug: "basic-concepts",
      category: "basics",
      order: 1,
      content: `# Basic Concepts of React

## What is React?
React is a JavaScript library for building user interfaces. It lets you create reusable UI components and manages the view layer of your application.

## History of React
- **Created by:** Jordan Walke, a software engineer at Facebook (now Meta)
- **First deployed:** Facebook's news feed in 2011
- **Open-sourced:** May 2013
- **Current version:** React 19 (2024)

## Why Was React Created?
Facebook had a big problem — their UI was a mess of spaghetti code. Every time they updated one part of the page, other parts would break. The news feed, notifications, and messages were all tangled together.

Jordan Walke was inspired by **XHP** (Facebook's PHP component system) and thought: "What if we could do this for JavaScript?"

## Problems React Solved

### 1. The DOM Problem
Before React, developers directly manipulated the DOM (Document Object Model). This was slow and error-prone:

\`\`\`javascript
// Old way — slow and messy
document.getElementById('list').innerHTML = '';
items.forEach(item => {
  document.getElementById('list').innerHTML += '<li>' + item + '</li>';
});
\`\`\`

React introduced the **Virtual DOM** — a lightweight copy of the real DOM in memory. React compares the old and new Virtual DOM and only updates what changed in the real DOM:

\`\`\`tsx
// React way — fast and clean
function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}
\`\`\`

### 2. The Spaghetti Code Problem
Before React, front-end code was a tangled mess of HTML, CSS, JavaScript, and jQuery selectors all mixed together. One function could break something completely unrelated.

React solved this with **components** — self-contained, reusable pieces that manage their own state and rendering:

\`\`\`tsx
// Each component is independent and reusable
function Header() { return <header>My App</header>; }
function Sidebar() { return <aside>Menu</aside>; }
function Content() { return <main>Content</main>; }
\`\`\`

### 3. The Data Flow Problem
In traditional apps, data could be changed from anywhere — any function, any event handler. This made debugging a nightmare.

React enforces **one-way data flow** — data flows from parent to child through props. You always know where data comes from and where it goes:

\`\`\`tsx
// Data flows DOWN: App -> UserCard -> UserName
function App() {
  const user = { name: 'Alice' };
  return <UserCard user={user} />;
}
\`\`\`

### 4. The State Synchronization Problem
Imagine a to-do app where you have a counter showing total items, a list of items, and a filter — all need to stay in sync. Before React, developers wrote tons of manual code to keep UI in sync with data.

React solved this with **declarative rendering** — you describe WHAT the UI should look like for a given state, and React handles the HOW:

\`\`\`tsx
function TodoApp() {
  const [todos, setTodos] = useState(['Learn React', 'Build app']);

  // UI automatically updates when todos changes
  return (
    <div>
      <p>Total: {todos.length}</p>
      {todos.map(t => <li key={t}>{t}</li>)}
    </div>
  );
}
\`\`\`

## Why Use React Today?

### 1. Component-Based Architecture
Build encapsulated components that manage their own state, then compose them to make complex UIs.

### 2. Virtual DOM Performance
Efficiently updates only what changed, making apps fast without manual DOM optimization.

### 3. Declarative UI
Write code that describes the UI for any given state — React handles the updates.

### 4. One-Way Data Binding
Predictable data flow makes debugging and reasoning about your app easier.

### 5. Rich Ecosystem
- **React Router** — routing
- **Redux / Zustand** — state management
- **Next.js** — full-stack framework with SSR/SSG
- **React Native** — mobile apps
- **Thousands** of libraries and tools

### 6. Job Market
React is the most in-demand front-end library. Used by:
- Facebook / Meta
- Instagram
- Netflix
- Airbnb
- Uber
- Twitter (X)
- GitHub
- Discord

### 7. Cross-Platform
- **Web** — React DOM
- **Mobile** — React Native (iOS & Android)
- **Desktop** — Electron + React
- **VR** — React 360

## React vs Other Frameworks

| Feature | React | Vue | Angular | Svelte |
|---------|-------|-----|---------|--------|
| Created | 2013 | 2014 | 2016 | 2016 |
| Type | Library | Library | Framework | Compiler |
| Learning Curve | Medium | Easy | Hard | Easy |
| Job Market | Highest | High | High | Growing |
| Community | Largest | Large | Large | Growing |
| Bundle Size | Medium | Small | Large | Smallest |

## Core Concepts

### 1. JSX (JavaScript XML)
JSX lets you write HTML-like code inside JavaScript:

\`\`\`tsx
const element = <h1>Hello, World!</h1>;
const app = (
  <div>
    <h1>My App</h1>
    <p>Welcome to React</p>
  </div>
);
\`\`\`

JSX is not HTML — it compiles to JavaScript function calls (\`React.createElement()\`).

### 2. Components
Components are reusable pieces of UI. There are two types:

**Function Components (recommended):**
\`\`\`tsx
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

**Arrow Function Components:**
\`\`\`tsx
const Greeting = ({ name }: { name: string }) => {
  return <h1>Hello, {name}!</h1>;
};
\`\`\`

### 3. Props (Properties)
Props are inputs passed to components — like function arguments:

\`\`\`tsx
function UserCard({ name, age, email }: { name: string; age: number; email: string }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
}

// Usage
<UserCard name="Alice" age={25} email="alice@example.com" />
\`\`\`

### 4. State (useState Hook)
State is data that changes over time inside a component:

\`\`\`tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
\`\`\`

### 5. Event Handling
React uses camelCase event names and passes handlers as props:

\`\`\`tsx
function Button() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <button onClick={handleClick}>Click Me</button>
  );
}
\`\`\`

With event parameters:
\`\`\`tsx
function SearchInput() {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  return <input type="text" onChange={handleChange} placeholder="Search..." />;
}
\`\`\`

### 6. Conditional Rendering
Show different UI based on conditions:

\`\`\`tsx
function Greeting({ isLoggedIn }: { isLoggedIn: boolean }) {
  // Inline if
  if (!isLoggedIn) {
    return <h1>Please sign in</h1>;
  }
  return <h1>Welcome back!</h1>;
}

// Ternary operator
function Status({ online }: { online: boolean }) {
  return <span>{online ? '🟢 Online' : '🔴 Offline'}</span>;
}

// Short-circuit
function Notification({ count }: { count: number }) {
  return <span>{count > 0 && \`You have \${count} new messages\`}</span>;
}
\`\`\`

### 7. Lists & Keys
Render arrays of data using \`.map()\`:

\`\`\`tsx
function TodoList() {
  const todos = [
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a project' },
    { id: 3, text: 'Deploy to production' },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
\`\`\`

**Keys** help React identify which items changed. Always use unique IDs, not array indexes.

### 8. Component Composition
Break UI into smaller components:

\`\`\`tsx
function App() {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

function Header() {
  return <header><h1>My App</h1></header>;
}

function Main() {
  return <main><p>Content goes here</p></main>;
}

function Footer() {
  return <footer><p>© 2025 My App</p></footer>;
}
\`\`\`

## Data Flow
React follows **one-way data flow** — data flows from parent to child via props:

\`\`\`tsx
function App() {
  const [user, setUser] = useState({ name: 'Alice', age: 25 });

  return (
    <div>
      <Header user={user} />
      <UserProfile user={user} />
    </div>
  );
}

function Header({ user }: { user: { name: string } }) {
  return <h1>Welcome, {user.name}</h1>;
}

function UserProfile({ user }: { user: { name: string; age: number } }) {
  return <p>{user.name} is {user.age} years old</p>;
}
\`\`\`

## Key Takeaways
- Components are reusable, composable pieces of UI
- Props flow down from parent to child (read-only)
- State is local to a component and triggers re-renders when changed
- JSX combines HTML-like syntax with JavaScript power
- Always use \`key\` when rendering lists
- Event handlers are passed as props (camelCase naming)`,
    },
    {
      title: "Components & JSX",
      slug: "components-jsx",
      category: "basics",
      order: 2,
      content: `# Components & JSX — Full Guide

## What is a Component?
A component is a reusable, self-contained piece of UI. Think of it like a LEGO block — you build small pieces, then snap them together to create something big.

## What is JSX?
JSX (JavaScript XML) is a syntax extension that lets you write HTML-like code inside JavaScript. It's not valid JavaScript — tools like Babel or Vite transpile it into \`React.createElement()\` calls.

\`\`\`tsx
// What you write (JSX)
const element = <h1>Hello, World!</h1>;

// What it compiles to (JavaScript)
const element = React.createElement('h1', null, 'Hello, World!');
\`\`\`

## Why Do We Need Components?
1. **Reusability** — write once, use everywhere
2. **Maintainability** — change one component, affects all instances
3. **Separation of concerns** — each component handles one thing
4. **Testability** — test components independently
5. **Team collaboration** — different people work on different components

## Why Do We Use JSX?
1. Familiar syntax for developers who know HTML
2. Combines UI logic with rendering in one place
3. Prevents XSS attacks (React escapes values by default)
4. Provides useful error messages during development
5. Enables TypeScript type checking on your UI

---

## Types of Components

### 1. Function Components (Modern — Recommended)
\`\`\`tsx
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}

// Arrow function version
const Greeting = ({ name }: { name: string }) => <h1>Hello, {name}!</h1>;
\`\`\`

### 2. Class Components (Legacy — Avoid)
\`\`\`tsx
class Greeting extends React.Component<{ name: string }> {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
\`\`\`

---

## How Components Work

### Props — Data Input
Props are read-only inputs passed from parent to child. Like function arguments.

\`\`\`tsx
// Define component with props
function UserCard({ name, age, email }: { name: string; age: number; email: string }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
}

// Use component — pass props like HTML attributes
<UserCard name="Alice" age={25} email="alice@example.com" />
\`\`\`

**Default Props:**
\`\`\`tsx
function Button({ label = "Click me", color = "blue" }) {
  return <button style={{ color }}>{label}</button>;
}
\`\`\`

**Spread Props:**
\`\`\`tsx
const user = { name: "Alice", age: 25 };
<UserCard {...user} />
\`\`\`

### Children — Nested Content
\`\`\`tsx
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">{children}</div>
    </div>
  );
}

// Usage
<Card title="My Card">
  <p>This is nested inside the card</p>
  <button>Click me</button>
</Card>
\`\`\`

---

## JSX Rules

### 1. Must Return a Single Root Element
\`\`\`tsx
// Wrong — returns two elements
function Bad() {
  return (
    <h1>Title</h1>
    <p>Paragraph</p>
  );
}

// Correct — use Fragment
function Good() {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
}

// Or use <div>
function AlsoGood() {
  return (
    <div>
      <h1>Title</h1>
      <p>Paragraph</p>
    </div>
  );
}
\`\`\`

### 2. Use className Instead of class
\`\`\`tsx
// Wrong
<div class="container">

// Correct
<div className="container">
\`\`\`

### 3. Use htmlFor Instead of for
\`\`\`tsx
// Wrong
<label for="email">Email</label>

// Correct
<label htmlFor="email">Email</label>
\`\`\`

### 4. Self-Closing Tags Must Have /
\`\`\`tsx
// Wrong
<img src="photo.jpg">
<input type="text">

// Correct
<img src="photo.jpg" />
<input type="text" />
\`\`\`

### 5. JavaScript Expressions Use Curly Braces {}
\`\`\`tsx
function App() {
  const name = "Alice";
  const items = [1, 2, 3];

  return (
    <div>
      <p>{name}</p>                    {/* variable */}
      <p>{2 + 2}</p>                  {/* expression */}
      <p>{name.toUpperCase()}</p>      {/* method call */}
      <p>{items.length > 0 ? "Has items" : "Empty"}</p>  {/* ternary */}
    </div>
  );
}
\`\`\`

---

## Conditional Rendering

### Method 1: if/else
\`\`\`tsx
function Greeting({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (!isLoggedIn) {
    return <h1>Please sign in</h1>;
  }
  return <h1>Welcome back!</h1>;
}
\`\`\`

### Method 2: Ternary Operator
\`\`\`tsx
function Status({ online }: { online: boolean }) {
  return <span>{online ? '🟢 Online' : '🔴 Offline'}</span>;
}
\`\`\`

### Method 3: Short-Circuit (&&)
\`\`\`tsx
function Notification({ count }: { count: number }) {
  return (
    <div>
      <span>🔔</span>
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  );
}
\`\`\`

### Method 4: Switch/Map
\`\`\`tsx
function StatusBadge({ status }: { status: "active" | "inactive" | "pending" }) {
  const badges = {
    active: <span className="green">Active</span>,
    inactive: <span className="red">Inactive</span>,
    pending: <span className="yellow">Pending</span>,
  };
  return badges[status];
}
\`\`\`

---

## Rendering Lists

### Basic Map
\`\`\`tsx
function TodoList() {
  const todos = [
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a project' },
    { id: 3, text: 'Deploy to production' },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
\`\`\`

### Why Keys Matter
Keys help React identify which items changed, added, or removed. Without keys, React re-renders the entire list on every change.

\`\`\`tsx
// Bad — using index as key
{items.map((item, index) => <li key={index}>{item}</li>)}

// Good — using unique ID
{items.map((item) => <li key={item.id}>{item}</li>)}
\`\`\`

### Filtered Lists
\`\`\`tsx
function FilteredList() {
  const [filter, setFilter] = useState('');
  const items = ['Apple', 'Banana', 'Cherry', 'Date'];

  const filtered = items.filter(item =>
    item.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      <ul>
        {filtered.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
\`\`\`

---

## Component Composition

### Why Compose Components?
Instead of one giant component, break your UI into small, focused pieces:

\`\`\`tsx
// Bad — one massive component
function App() {
  return (
    <div>
      <nav>...</nav>        {/* 50 lines of nav code */}
      <header>...</header>  {/* 30 lines of header code */}
      <main>...</main>      {/* 100 lines of main code */}
      <footer>...</footer>  {/* 40 lines of footer code */}
    </div>
  );
}

// Good — composed from small components
function App() {
  return (
    <div>
      <Navbar />
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}
\`\`\`

### Real-World Example
\`\`\`tsx
function Dashboard() {
  return (
    <Layout>
      <Sidebar>
        <NavItem icon="🏠" label="Home" />
        <NavItem icon="📊" label="Analytics" />
        <NavItem icon="⚙️" label="Settings" />
      </Sidebar>
      <Main>
        <StatsCard title="Users" value={1234} />
        <StatsCard title="Revenue" value={5678} />
        <RecentActivity />
      </Main>
    </Layout>
  );
}
\`\`\`

---

## Event Handling

### Basic Events
\`\`\`tsx
function Button() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    console.log('Key pressed:', e.key);
  };

  return (
    <button onClick={handleClick} onKeyPress={handleKeyPress}>
      Click Me
    </button>
  );
}
\`\`\`

### Form Events
\`\`\`tsx
function LoginForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  );
}
\`\`\`

### Passing Arguments to Handlers
\`\`\`tsx
function TodoList() {
  const handleDelete = (id: number) => {
    console.log('Delete todo:', id);
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => handleDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
\`\`\`

---

## Styling Components

### Inline Styles
\`\`\`tsx
function StyledBox() {
  return <div style={{ color: 'red', fontSize: 16 }}>Red text</div>;
}
\`\`\`

### CSS Classes
\`\`\`tsx
function StyledButton() {
  return <button className="btn btn-primary">Click me</button>;
}
\`\`\`

### Conditional Classes
\`\`\`tsx
function Tab({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <button className={\`tab \${active ? 'tab-active' : ''}\`}>
      {children}
    </button>
  );
}
\`\`\``,
    },
    {
      title: "Hooks",
      slug: "hooks",
      category: "basics",
      order: 3,
      content: `# React Hooks — Full Guide

## What Are Hooks?
Hooks are special functions that let you "hook into" React features from function components. They let you use state, lifecycle methods, context, and more — without writing class components.

## Why Were Hooks Created?
Before Hooks (React 16.7, February 2019), you needed class components for state and lifecycle:
1. Class components were verbose and confusing
2. Logic was split across lifecycle methods (componentDidMount, componentDidUpdate, etc.)
3. Reusing stateful logic between components was hard (Higher-Order Components, Render Props were complex)
4. Classes confused both people and machines (this binding, etc.)

Hooks solve all of these problems.

## When to Use Hooks?
- When your component needs to **manage state** → \`useState\`
- When your component needs to **do something after render** → \`useEffect\`
- When you need to **access context** → \`useContext\`
- When you need to **reference a DOM element** → \`useRef\`
- When you need to **optimize performance** → \`useMemo\`, \`useCallback\`
- When you need to **extract reusable logic** → Custom Hooks

## Where Can You Use Hooks?
- Only inside **function components**
- Only at the **top level** (not inside loops, conditions, or nested functions)
- Only inside **React components** (not regular JavaScript functions)

---

## The Rules of Hooks
1. **Only call Hooks at the top level** — never inside loops, conditions, or nested functions
2. **Only call Hooks from React functions** — from function components or custom Hooks

\`\`\`tsx
// Wrong — inside a condition
if (isLoggedIn) {
  const [user, setUser] = useState(null); // Error!
}

// Right — always at top level
const [user, setUser] = useState(null);
if (isLoggedIn) {
  // use user here
}
\`\`\`

---

## useState — Managing State

### What is it?
\`useState\` lets your component remember values between renders. It's the most basic Hook.

### What does it return?
An array with two items: the current state value and a function to update it.

### Why use it?
Without state, your component is static — it shows the same thing every time. State makes it interactive.

\`\`\`tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  //  count = current value (0)
  //  setCount = function to update it

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
\`\`\`

### How State Updates Work
\`\`\`tsx
// Direct value
setCount(5);

// Based on previous value (recommended for async updates)
setCount(prev => prev + 1);

// Object state
const [user, setUser] = useState({ name: 'Alice', age: 25 });

// Must spread to keep other properties
setUser(prev => ({ ...prev, age: 26 }));

// Array state
const [items, setItems] = useState([1, 2, 3]);

// Add item
setItems(prev => [...prev, 4]);

// Remove item
setItems(prev => prev.filter(item => item !== 2));
\`\`\`

### Lazy Initialization
\`\`\`tsx
// Expensive computation — runs on every render
const [state, setState] = useState(expensiveComputation());

// Lazy — runs only on initial render
const [state, setState] = useState(() => expensiveComputation());
\`\`\`

---

## useEffect — Side Effects

### What is it?
\`useEffect\` lets you perform side effects in your component: data fetching, subscriptions, DOM manipulation, timers, etc.

### When does it run?
- After every render (default)
- When specific dependencies change
- Once on mount (empty dependency array)
- Cleanup function runs before unmount or re-run

### Why use it?
Components should just render UI. Side effects (API calls, event listeners, timers) need a separate place — that's \`useEffect\`.

\`\`\`tsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  return <h1>{user?.name}</h1>;
}
\`\`\`

### Dependency Array Patterns
\`\`\`tsx
// Runs after EVERY render (no dependency array)
useEffect(() => {
  console.log('Rendered');
});

// Runs ONLY on first render (empty array)
useEffect(() => {
  console.log('Mounted');
}, []);

// Runs when 'count' or 'name' changes
useEffect(() => {
  console.log('Count or name changed');
}, [count, name]);
\`\`\`

### Cleanup Function
\`\`\`tsx
useEffect(() => {
  const interval = setInterval(() => {
    console.log('tick');
  }, 1000);

  // Cleanup — runs before unmount or re-run
  return () => clearInterval(interval);
}, []);
\`\`\`

### Real-World Examples
\`\`\`tsx
// Document title
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);

// Window resize listener
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// Local storage sync
useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);
\`\`\`

---

## useContext — Accessing Context

### What is it?
\`useContext\` lets you read values from the nearest Context Provider above, without passing props through every level.

### Why use it?
To avoid "prop drilling" — passing props through 5+ components just to reach a deeply nested child.

\`\`\`tsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext('light');

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return <ThemedButton />;
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click me</button>;
}
\`\`\`

---

## useRef — DOM Access & Mutable Values

### What is it?
\`useRef\` creates a mutable reference that persists across renders without causing re-renders.

### When to use it?
1. Accessing DOM elements (focus, scroll, measurements)
2. Storing values that shouldn't trigger re-renders (timers, previous values)
3. Storing any mutable value

\`\`\`tsx
import { useRef } from 'react';

function TextInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}
\`\`\`

### Storing Previous Value
\`\`\`tsx
function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = useRef(count);

  useEffect(() => {
    prevCount.current = count;
  }, [count]);

  return (
    <div>
      <p>Now: {count}, Before: {prevCount.current}</p>
    </div>
  );
}
\`\`\`

### Storing Timer IDs
\`\`\`tsx
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return (
    <div>
      <p>{seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
\`\`\`

---

## useMemo — Memoizing Expensive Calculations

### What is it?
\`useMemo\` caches the result of an expensive calculation so it only re-runs when dependencies change.

### When to use it?
When you have a slow computation that you don't want to repeat on every render.

\`\`\`tsx
import { useMemo } from 'react';

function TodoList({ todos, filter }: { todos: Todo[]; filter: string }) {
  const filtered = useMemo(() => {
    console.log('Filtering...');
    return todos.filter(t => t.text.toLowerCase().includes(filter.toLowerCase()));
  }, [todos, filter]);

  return (
    <ul>
      {filtered.map(todo => <li key={todo.id}>{todo.text}</li>)}
    </ul>
  );
}
\`\`\`

---

## useCallback — Memoizing Functions

### What is it?
\`useCallback\` caches a function definition so it's not recreated on every render.

### When to use it?
When passing functions as props to child components that use \`React.memo\`.

\`\`\`tsx
import { useCallback, useState } from 'react';

function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <input value={text} onChange={e => setText(e.target.value)} />
      <ExpensiveButton onClick={handleClick} />
    </div>
  );
}

const ExpensiveButton = React.memo(({ onClick }: { onClick: () => void }) => {
  console.log('ExpensiveButton rendered');
  return <button onClick={onClick}>Click me</button>;
});
\`\`\`

---

## useReducer — Complex State Logic

### What is it?
\`useReducer\` is an alternative to \`useState\` for complex state logic. Uses the same pattern as Redux.

### When to use it?
- When state has multiple sub-values
- When the next state depends on the previous one
- When state logic is complex

\`\`\`tsx
import { useReducer } from 'react';

type State = { count: number };
type Action = { type: 'increment' } | { type: 'decrement' } | { type: 'reset' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}
\`\`\`

---

## Custom Hooks — Extracting Reusable Logic

### What are they?
Custom Hooks are regular functions that use other Hooks. They let you extract component logic into reusable functions.

### Naming Convention
Must start with \`use\` (e.g., \`useCounter\`, \`useFetch\`, \`useLocalStorage\`)

### Why use them?
To avoid duplicating stateful logic across multiple components.

\`\`\`tsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

function CounterA() {
  const { count, increment, decrement, reset } = useCounter(0);
  return (
    <div>
      <p>A: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

function CounterB() {
  const { count, increment } = useCounter(100);
  return <p>B: {count} <button onClick={increment}>+</button></p>;
}
\`\`\`

### Real-World Custom Hooks
\`\`\`tsx
// useFetch
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Usage
function Users() {
  const { data: users, loading, error } = useFetch<User[]>('/api/users');
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

\`\`\`tsx
// useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  return (
    <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
      Current: {theme}
    </button>
  );
}
\`\`\`

---

## Hooks Quick Reference

| Hook | Purpose | When to Use |
|------|---------|-------------|
| \`useState\` | Local state | Component needs to remember values |
| \`useEffect\` | Side effects | API calls, subscriptions, DOM updates |
| \`useContext\` | Read context | Avoid prop drilling |
| \`useRef\` | DOM / mutable values | Focus, timers, previous values |
| \`useMemo\` | Cache calculations | Expensive computations |
| \`useCallback\` | Cache functions | Pass functions to memoized children |
| \`useReducer\` | Complex state | Multiple state transitions |
| Custom Hooks | Extract logic | Reuse stateful logic across components |`,
    },
    {
      title: "State Management",
      slug: "state-management",
      category: "advanced",
      order: 4,
      content: `# State Management

## Props Drilling Problem
Pass props through many levels — messy and hard to maintain.

## Context API
\`\`\`tsx
const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Child />
    </ThemeContext.Provider>
  );
}

function Child() {
  const theme = useContext(ThemeContext);
}
\`\`\`

## useReducer
\`\`\`tsx
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
\`\`\`

## External Libraries
- **Zustand** — simple and lightweight
- **Redux Toolkit** — for complex apps
- **Jotai** — atomic state
- **TanStack Query** — server state
\`\`\`tsx
// Zustand example
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
\`\`\``,
    },
    {
      title: "Data Fetching & Retrieval",
      slug: "data-fetching",
      category: "advanced",
      order: 5,
      content: `# Data Fetching & Retrieval in React

## What is Data Fetching?
Data fetching is the process of loading data from an API, database, or server into your React component. Almost every real app needs to fetch data — user profiles, products, posts, etc.

## Why is it Important?
- React components start with no data — they need to fetch it
- Users expect real-time, up-to-date information
- Proper data fetching handles loading, errors, and caching

## When to Fetch Data?
- On component mount (initial load)
- When a dependency changes (e.g., user ID changes)
- On user action (button click, form submit)
- On interval (polling for updates)
- On scroll (infinite scroll / pagination)

---

## Method 1: Fetch API + useEffect (Basic)

### What is it?
The most basic approach — use the browser's built-in \`fetch()\` inside \`useEffect\`.

\`\`\`tsx
import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

### Async/Await Version (Recommended)
\`\`\`tsx
useEffect(() => {
  async function fetchUsers() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  fetchUsers();
}, []);
\`\`\`

### With Dependencies (Re-fetch on Change)
\`\`\`tsx
function UserPosts({ userId }: { userId: number }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch(\`/api/users/\${userId}/posts\`);
      const data = await res.json();
      setPosts(data);
    }

    fetchPosts();
  }, [userId]); // re-fetch when userId changes

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
\`\`\`

---

## Method 2: Custom useFetch Hook (Reusable)

### What is it?
Extract the fetch logic into a custom Hook so you can reuse it across components.

\`\`\`tsx
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(url);
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

        const json = await res.json();
        if (!cancelled) {
          setData(json);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    // Cleanup — prevent state updates after unmount
    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
}
\`\`\`

### Usage
\`\`\`tsx
function ProductList() {
  const { data: products, loading, error } = useFetch<Product[]>('/api/products');

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid">
      {products?.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function UserProfile({ id }: { id: number }) {
  const { data: user, loading, error } = useFetch<User>(\`/api/users/\${id}\`);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>Error: {error}</p>;

  return <h1>{user?.name}</h1>;
}
\`\`\`

---

## Method 3: Axios (Popular HTTP Client)

### What is it?
Axios is a popular HTTP library that provides a cleaner API than fetch, automatic JSON parsing, and better error handling.

### Install
\`\`\`bash
npm install axios
\`\`\`

### Basic Usage
\`\`\`tsx
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        // Axios auto-parses JSON
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);
}
\`\`\`

### Axios Instance (Recommended)
\`\`\`tsx
// api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// Response interceptor — handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
\`\`\`

### Axios with Custom Hook
\`\`\`tsx
function useAxios<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        const { data: response } = await api.get(url);
        if (!cancelled) setData(response);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}
\`\`\`

---

## Method 4: React Query / TanStack Query (Production)

### What is it?
TanStack Query (formerly React Query) is the industry standard for server state management. It handles caching, background refetching, retries, and more.

### Install
\`\`\`bash
npm install @tanstack/react-query
\`\`\`

### Setup Provider
\`\`\`tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserList />
    </QueryClientProvider>
  );
}
\`\`\`

### useQuery Hook
\`\`\`tsx
import { useQuery } from '@tanstack/react-query';

function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.map((user: User) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

### useMutation (Create/Update/Delete)
\`\`\`tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

function CreateUser() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newUser: NewUser) =>
      fetch('/api/users', {
        method: 'POST',
        body: JSON.stringify(newUser),
      }).then(res => res.json()),

    onSuccess: () => {
      // Refetch users list after creation
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      mutation.mutate({ name: 'Alice', email: 'alice@example.com' });
    }}>
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
\`\`\`

### Why TanStack Query?
| Feature | useEffect + fetch | TanStack Query |
|---------|-------------------|----------------|
| Caching | Manual | Automatic |
| Background Refetch | Manual | Built-in |
| Retry on Failure | Manual | Built-in |
| Loading/Error State | Manual | Built-in |
| Deduplication | Manual | Automatic |
| Stale-While-Revalidate | Manual | Built-in |
| Pagination | Complex | Simple |

---

## Method 5: Server-Side Fetching (Next.js)

### What is it?
In Next.js, you can fetch data on the server before the component renders. This is better for SEO and initial load performance.

### Server Component (App Router)
\`\`\`tsx
// app/users/page.tsx — Server Component (no "use client")
async function UserList() {
  const res = await fetch('https://api.example.com/users', {
    cache: 'no-store', // or 'force-cache' for static
  });
  const users = await res.json();

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
\`\`\`

### Server Component with Client Component
\`\`\`tsx
// app/users/page.tsx — Server fetch, client interactivity
import UserTable from './UserTable';

async function UsersPage() {
  const res = await fetch('https://api.example.com/users');
  const users = await res.json();

  return <UserTable users={users} />;
}

// app/users/UserTable.tsx — Client Component
"use client";

function UserTable({ users }: { users: User[] }) {
  const [search, setSearch] = useState('');

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input value={search} onChange={e => setSearch(e.target.value)} />
      <table>
        {filtered.map(user => (
          <tr key={user.id}><td>{user.name}</td></tr>
        ))}
      </table>
    </div>
  );
}
\`\`\`

---

## Handling Loading & Error States

### Complete Pattern
\`\`\`tsx
function DataComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch('/api/data');
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Something went wrong');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true };
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="spinner">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 rounded-full" />
        <p>Loading data...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="error">
        <p>Failed to load data</p>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  // Empty state
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return <p>No data available</p>;
  }

  // Success state
  return (
    <div>
      {/* render data */}
    </div>
  );
}
\`\`\`

---

## Posting Data (POST/PUT/DELETE)

### Basic POST Request
\`\`\`tsx
function CreatePost() {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      if (!res.ok) throw new Error('Failed to create post');

      const newPost = await res.json();
      console.log('Created:', newPost);
      setTitle('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Post title"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Post'}
      </button>
    </form>
  );
}
\`\`\`

### Axios POST
\`\`\`tsx
const createPost = async (data: NewPost) => {
  const { data: result } = await api.post('/posts', data);
  return result;
};

const updatePost = async (id: number, data: Partial<Post>) => {
  const { data: result } = await api.put(\`/posts/\${id}\`, data);
  return result;
};

const deletePost = async (id: number) => {
  await api.delete(\`/posts/\${id}\`);
};
\`\`\`

---

## Data Fetching Patterns

### Parallel Fetching
\`\`\`tsx
function Dashboard() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchData() {
      // Fetch both at the same time
      const [usersRes, statsRes] = await Promise.all([
        fetch('/api/users'),
        fetch('/api/stats'),
      ]);

      setUsers(await usersRes.json());
      setStats(await statsRes.json());
    }

    fetchData();
  }, []);
}
\`\`\`

### Sequential Fetching
\`\`\`tsx
function UserWithPosts({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      // First fetch user, then fetch their posts
      const userRes = await fetch(\`/api/users/\${userId}\`);
      const userData = await userRes.json();
      setUser(userData);

      const postsRes = await fetch(\`/api/users/\${userId}/posts\`);
      const postsData = await postsRes.json();
      setPosts(postsData);
    }

    fetchData();
  }, [userId]);
}
\`\`\`

### Polling (Auto Refetch)
\`\`\`tsx
function LiveNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Fetch immediately
    fetchNotifications();

    // Then every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  async function fetchNotifications() {
    const res = await fetch('/api/notifications');
    const data = await res.json();
    setNotifications(data);
  }
}
\`\`\`

### Infinite Scroll
\`\`\`tsx
function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadMore();
  }, [page]);

  async function loadMore() {
    const res = await fetch(\`/api/items?page=\${page}\`);
    const newItems = await res.json();

    if (newItems.length === 0) {
      setHasMore(false);
    } else {
      setItems(prev => [...prev, ...newItems]);
    }
  }

  return (
    <div>
      {items.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
      {hasMore && (
        <button onClick={() => setPage(p => p + 1)}>
          Load More
        </button>
      )}
    </div>
  );
}
\`\`\`

---

## Cancellation & Cleanup

### Why Cancel Requests?
If a component unmounts while a fetch is in progress, trying to update state causes a memory leak warning.

\`\`\`tsx
useEffect(() => {
  const controller = new AbortController();

  async function fetchData() {
    try {
      const res = await fetch('/api/data', {
        signal: controller.signal,
      });
      const data = await res.json();
      setData(data);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        // Request was cancelled — this is expected
        return;
      }
      setError(err.message);
    }
  }

  fetchData();

  // Cleanup — abort request on unmount
  return () => controller.abort();
}, []);
\`\`\`

---

## Quick Comparison

| Method | Best For | Caching | Complexity |
|--------|----------|---------|------------|
| fetch + useEffect | Simple apps, learning | None | Low |
| Custom useFetch Hook | Small projects | None | Low |
| Axios | Better API, interceptors | None | Low |
| TanStack Query | Production apps | Built-in | Medium |
| Server Components | Next.js apps | Built-in | Medium |`,
    },
    {
      title: "React Libraries & Ecosystem",
      slug: "libraries-ecosystem",
      category: "advanced",
      order: 6,
      content: `# React Libraries & Ecosystem

## What are Libraries?
Libraries are pre-built packages of code that solve common problems. Instead of building everything from scratch, you install a library and use its functions/components.

## Why Use Libraries?
1. **Save time** — don't reinvent the wheel
2. **Battle-tested** — used by thousands of developers
3. **Maintained** — bugs get fixed, security patches released
4. **Best practices** — follow industry standards
5. **Community** — lots of tutorials, Stack Overflow answers, docs

## How to Install?
\`\`\`bash
npm install <library-name>
# or
yarn add <library-name>
# or
pnpm add <library-name>
\`\`\`

---

# INTERNAL (Built-in React) Libraries

These come with React — no installation needed.

## 1. useState — State Management
\`\`\`tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;
}
\`\`\`

**When to use:** Any time your component needs to remember a value.

---

## 2. useEffect — Side Effects
\`\`\`tsx
import { useEffect } from 'react';

function Timer() {
  useEffect(() => {
    const id = setInterval(() => console.log('tick'), 1000);
    return () => clearInterval(id);
  }, []);
}
\`\`\`

**When to use:** API calls, subscriptions, DOM manipulation, timers.

---

## 3. useContext — Context API
\`\`\`tsx
import { createContext, useContext } from 'react';

const UserContext = createContext(null);

function Profile() {
  const user = useContext(UserContext);
  return <p>{user?.name}</p>;
}
\`\`\`

**When to use:** Share data across many components without prop drilling.

---

## 4. useRef — DOM & Mutable Values
\`\`\`tsx
import { useRef } from 'react';

function SearchInput() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}
\`\`\`

**When to use:** Access DOM elements, store timer IDs, keep mutable values.

---

## 5. useMemo — Memoize Calculations
\`\`\`tsx
import { useMemo } from 'react';

function SortedList({ items, sortKey }: { items: Item[]; sortKey: string }) {
  const sorted = useMemo(() => {
    return [...items].sort((a, b) => a[sortKey].localeCompare(b[sortKey]));
  }, [items, sortKey]);

  return <ul>{sorted.map(i => <li key={i.id}>{i.name}</li>)}</ul>;
}
\`\`\`

**When to use:** Expensive computations that don't need to re-run every render.

---

## 6. useCallback — Memoize Functions
\`\`\`tsx
import { useCallback } from 'react';

function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);

  return <ExpensiveChild onClick={handleClick} />;
}
\`\`\`

**When to use:** Pass stable function references to memoized children.

---

## 7. useReducer — Complex State
\`\`\`tsx
import { useReducer } from 'react';

function todoReducer(state, action) {
  switch (action.type) {
    case 'add': return [...state, action.payload];
    case 'remove': return state.filter(t => t.id !== action.payload);
    default: return state;
  }
}

function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  return <button onClick={() => dispatch({ type: 'add', payload: { id: 1, text: 'Learn React' } })}>Add</button>;
}
\`\`\`

**When to use:** Complex state logic with multiple sub-values and transitions.

---

## 8. useImperativeHandle — Custom Handle
\`\`\`tsx
import { useRef, useImperativeHandle, forwardRef } from 'react';

const Input = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => (inputRef.current.value = ''),
  }));

  return <input ref={inputRef} />;
});
\`\`\`

**When to use:** Expose custom methods from a child component to a parent.

---

## 9. useLayoutEffect — Synchronous DOM
\`\`\`tsx
import { useLayoutEffect, useRef, useState } from 'react';

function Tooltip() {
  const ref = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    setPosition({ top: rect.bottom + 8, left: rect.left });
  }, []);

  return <div ref={ref} style={{ position: 'absolute', top: position.top, left: position.left }}>Tooltip</div>;
}
\`\`\`

**When to use:** When you need to read/measure the DOM and apply changes before the browser paints.

---

## 10. useId — Unique IDs
\`\`\`tsx
import { useId } from 'react';

function FormField() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" />
    </>
  );
}
\`\`\`

**When to use:** Generate stable unique IDs for form elements and accessibility.

---

# EXTERNAL (Third-Party) Libraries

## State Management

### Zustand
**What:** Lightweight state management (1KB). The simplest alternative to Redux.

**Install:**
\`\`\`bash
npm install zustand
\`\`\`

**Why:** Zero boilerplate, no providers needed, works everywhere.

\`\`\`tsx
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

function Counter() {
  const { count, increment, decrement, reset } = useStore();
  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
\`\`\`

---

### Redux Toolkit (RTK)
**What:** The official, batteries-included Redux library for complex state.

**Install:**
\`\`\`bash
npm install @reduxjs/toolkit react-redux
\`\`\`

**Why:** Best for large apps with complex state, middleware, devtools.

\`\`\`tsx
import { createSlice, configureStore } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    incrementByAmount: (state, action) => { state.value += action.payload; },
  },
});

const store = configureStore({ reducer: { counter: counterSlice.reducer } });

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+</button>
      <button onClick={() => dispatch(counterSlice.actions.incrementByAmount(5))}>+5</button>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}
\`\`\`

---

### Jotai
**What:** Primitive and flexible state management using atoms.

**Install:**
\`\`\`bash
npm install jotai
\`\`\`

**Why:** Minimal, derived state is easy, no boilerplate.

\`\`\`tsx
import { atom, useAtom } from 'jotai';

const countAtom = atom(0);
const doubledAtom = atom((get) => get(countAtom) * 2);

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  const [doubled] = useAtom(doubledAtom);

  return (
    <div>
      <p>Count: {count}, Doubled: {doubled}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
    </div>
  );
}
\`\`\`

---

## Data Fetching

### TanStack Query (React Query)
**What:** The industry standard for server state management.

**Install:**
\`\`\`bash
npm install @tanstack/react-query
\`\`\`

**Why:** Automatic caching, background refetching, retries, pagination, optimistic updates.

\`\`\`tsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(r => r.json()),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

---

### SWR
**What:** Lightweight data fetching by Vercel (creators of Next.js).

**Install:**
\`\`\`bash
npm install swr
\`\`\`

**Why:** Simpler than React Query, good for basic caching.

\`\`\`tsx
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

function Users() {
  const { data, error, isLoading } = useSWR('/api/users', fetcher);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

---

### Axios
**What:** Promise-based HTTP client with interceptors, automatic transforms.

**Install:**
\`\`\`bash
npm install axios
\`\`\`

**Why:** Better API than fetch, request/response interceptors, auto JSON parsing.

\`\`\`tsx
import axios from 'axios';

const api = axios.create({ baseURL: 'https://api.example.com' });

// GET
const { data } = await api.get('/users');

// POST
const { data } = await api.post('/users', { name: 'Alice' });

// PUT
await api.put('/users/1', { name: 'Bob' });

// DELETE
await api.delete('/users/1');
\`\`\`

---

## Routing

### React Router
**What:** The standard routing library for React SPAs.

**Install:**
\`\`\`bash
npm install react-router-dom
\`\`\`

**Why:** Client-side routing without page reloads, nested routes, loaders.

\`\`\`tsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/users">Users</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

function UserProfile() {
  const { id } = useParams();
  return <h1>User {id}</h1>;
}
\`\`\`

---

## Forms

### React Hook Form
**What:** Performant form library with minimal re-renders.

**Install:**
\`\`\`bash
npm install react-hook-form
\`\`\`

**Why:** Fastest form library, built-in validation, minimal boilerplate.

\`\`\`tsx
import { useForm } from 'react-hook-form';

type FormData = { name: string; email: string; password: string };

function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: 'Name is required' })} placeholder="Name" />
      {errors.name && <span>{errors.name.message}</span>}

      <input {...register('email', {
        required: 'Email is required',
        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
      })} placeholder="Email" />
      {errors.email && <span>{errors.email.message}</span>}

      <input {...register('password', { minLength: { value: 8, message: 'Min 8 chars' } })} type="password" />
      {errors.password && <span>{errors.password.message}</span>}

      <button type="submit">Sign Up</button>
    </form>
  );
}
\`\`\`

---

### Zod
**What:** TypeScript-first schema validation.

**Install:**
\`\`\`bash
npm install zod
\`\`\`

**Why:** Type-safe validation, works great with React Hook Form.

\`\`\`tsx
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  age: z.number().min(18, 'Must be 18+'),
});

type FormData = z.infer<typeof schema>;

function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}

      <input {...register('email', { valueAsNumber: false })} />
      {errors.email && <span>{errors.email.message}</span>}

      <input {...register('age', { valueAsNumber: true })} type="number" />
      {errors.age && <span>{errors.age.message}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
\`\`\`

---

## UI Component Libraries

### shadcn/ui
**What:** Re-copyable components built with Radix UI + Tailwind CSS.

**Install:**
\`\`\`bash
npx shadcn@latest init
npx shadcn@latest add button
\`\`\`

**Why:** Copy-paste components, fully customizable, no package dependency.

\`\`\`tsx
import { Button } from '@/components/ui/button';

function App() {
  return (
    <div>
      <Button variant="default">Default</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="outline">Outline</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
\`\`\`

---

### Radix UI
**What:** Unstyled, accessible UI primitives.

**Install:**
\`\`\`bash
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
\`\`\`

**Why:** Fully accessible (WAI-ARIA), unstyled (you control the look), composable.

\`\`\`tsx
import * as Dialog from '@radix-ui/react-dialog';

function Modal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button>Open Modal</button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg">
          <Dialog.Title>Are you sure?</Dialog.Title>
          <Dialog.Description>This action cannot be undone.</Dialog.Description>
          <Dialog.Close asChild>
            <button>Close</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
\`\`\`

---

### Ant Design (AntD)
**What:** Enterprise UI library with 60+ components.

**Install:**
\`\`\`bash
npm install antd
\`\`\`

**Why:** Great for admin dashboards, lots of components out of the box.

\`\`\`tsx
import { Button, Space, Modal, Table } from 'antd';

function Dashboard() {
  return (
    <Space>
      <Button type="primary">Primary</Button>
      <Button>Danger</Button>
    </Space>
  );
}
\`\`\`

---

### MUI (Material UI)
**What:** Google's Material Design components for React.

**Install:**
\`\`\`bash
npm install @mui/material @emotion/react @emotion/styled
\`\`\`

**Why:** Beautiful Material Design, great docs, large community.

\`\`\`tsx
import { Button, TextField, Card, CardContent, Typography } from '@mui/material';

function LoginForm() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5">Login</Typography>
        <TextField label="Email" fullWidth margin="normal" />
        <TextField label="Password" type="password" fullWidth margin="normal" />
        <Button variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
      </CardContent>
    </Card>
  );
}
\`\`\`

---

## Styling

### Tailwind CSS
**What:** Utility-first CSS framework.

**Install:**
\`\`\`bash
npm install tailwindcss @tailwindcss/vite
\`\`\`

**Why:** Rapid styling, no CSS files, consistent design system.

\`\`\`tsx
function Card() {
  return (
    <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-zinc-700 transition-colors">
      <h3 className="text-lg font-semibold text-white">Card Title</h3>
      <p className="text-zinc-400 mt-2">Card description goes here.</p>
      <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
        Action
      </button>
    </div>
  );
}
\`\`\`

---

### Styled Components
**What:** CSS-in-JS — write CSS inside JavaScript.

**Install:**
\`\`\`bash
npm install styled-components
\`\`\`

**Why:** Scoped styles, dynamic props, no class name conflicts.

\`\`\`tsx
import styled from 'styled-components';

const Card = styled.div\`
  background: #18181b;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #27272a;

  &:hover {
    border-color: #3f3f46;
  }
\`;

const Title = styled.h3\`
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
\`;

const Button = styled.button\`
  background: #6366f1;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;

  &:hover {
    background: #818cf8;
  }
\`;
\`\`\`

---

### Emotion
**What:** Performant CSS-in-JS library.

**Install:**
\`\`\`bash
npm install @emotion/react @emotion/styled
\`\`\`

**Why:** Used by MUI, zero-config, fast runtime.

\`\`\`tsx
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Box() {
  return (
    <div css={css\`
      background: #18181b;
      padding: 24px;
      border-radius: 12px;
    \`}>
      <p css={css\`color: #a1a1aa;\`}>Hello</p>
    </div>
  );
}
\`\`\`

---

## Animation

### Framer Motion
**What:** Production-ready animation library.

**Install:**
\`\`\`bash
npm install framer-motion
\`\`\`

**Why:** Simple API, smooth animations, gestures, layout animations.

\`\`\`tsx
import { motion, AnimatePresence } from 'framer-motion';

function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <h3>Animated Card</h3>
    </motion.div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <AnimatePresence>
      {items.map((item) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          layout
        >
          {item}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
\`\`\`

---

### React Spring
**What:** Spring-physics based animation library.

**Install:**
\`\`\`bash
npm install @react-spring/web
\`\`\`

**Why:** Physics-based animations feel more natural than CSS transitions.

\`\`\`tsx
import { useSpring, animated } from '@react-spring/web';

function AnimatedBox() {
  const styles = useSpring({
    from: { opacity: 0, y: 100 },
    to: { opacity: 1, y: 0 },
  });

  return <animated.div style={styles}>Hello World</animated.div>;
}
\`\`\`

---

## Icons

### Lucide React
**What:** Beautiful, consistent icon library.

**Install:**
\`\`\`bash
npm install lucide-react
\`\`\`

**Why:** Tree-shakeable, 1500+ icons, consistent design.

\`\`\`tsx
import { Home, Settings, User, Search, Mail } from 'lucide-react';

function Navigation() {
  return (
    <nav>
      <Home className="w-5 h-5" />
      <Search className="w-5 h-5" />
      <User className="w-5 h-5" />
      <Settings className="w-5 h-5" />
      <Mail className="w-5 h-5" />
    </nav>
  );
}
\`\`\`

---

### React Icons
**What:** Icon library with icons from 40+ icon packs.

**Install:**
\`\`\`bash
npm install react-icons
\`\`\`

**Why:** One package for Font Awesome, Material, Feather, and more.

\`\`\`tsx
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';
import { HiOutlineMail } from 'react-icons/hi';

function TechStack() {
  return (
    <div>
      <FaReact className="text-cyan-400" />
      <FaNodeJs className="text-green-500" />
      <FaPython className="text-yellow-500" />
      <SiTypescript className="text-blue-500" />
      <SiTailwindcss className="text-cyan-400" />
      <HiOutlineMail />
    </div>
  );
}
\`\`\`

---

## Utilities

### date-fns
**What:** Modern date utility library.

**Install:**
\`\`\`bash
npm install date-fns
\`\`\`

**Why:** Tree-shakeable, immutable, 200+ functions.

\`\`\`tsx
import { format, formatDistanceToNow, isAfter, subDays } from 'date-fns';

function Dates() {
  const now = new Date();
  return (
    <div>
      <p>Formatted: {format(now, 'MMM dd, yyyy')}</p>
      <p>Relative: {formatDistanceToNow(subDays(now, 3))} ago</p>
      <p>Is future: {isAfter(subDays(now, 1), now) ? 'Yes' : 'No'}</p>
    </div>
  );
}
\`\`\`

---

### Lodash
**What:** Utility library for arrays, objects, strings, functions.

**Install:**
\`\`\`bash
npm install lodash
\`\`\`

**Why:** 300+ utility functions for common operations.

\`\`\`tsx
import _ from 'lodash';

const arr = [1, 2, 3, 4, 5];
_.chunk(arr, 2);       // [[1,2], [3,4], [5]]
_.debounce(fn, 300);    // debounce function calls
_.cloneDeep(obj);       // deep clone
_.get(obj, 'a.b.c');    // safe nested access
_.groupBy(arr, 'type'); // group array by property
\`\`\`

---

### uuid
**What:** Generate unique IDs.

**Install:**
\`\`\`bash
npm install uuid
\`\`\`

**Why:** RFC-compliant UUIDs for database records, session IDs.

\`\`\`tsx
import { v4 as uuidv4 } from 'uuid';

function TodoApp() {
  const addTodo = (text: string) => {
    const newTodo = { id: uuidv4(), text, done: false };
    setTodos(prev => [...prev, newTodo]);
  };
}
\`\`\`

---

## Table / Data Grid

### TanStack Table
**What:** Headless table library for building data grids.

**Install:**
\`\`\`bash
npm install @tanstack/react-table
\`\`\`

**Why:** Full control over markup and styling, handles sorting/filtering/pagination.

\`\`\`tsx
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';

const columns = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Email', accessorKey: 'email' },
  { header: 'Age', accessorKey: 'age' },
];

function UserTable({ data }: { data: User[] }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map(header => (
              <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map(row => (
          <tr key={row.id}>
            {row.getVisibleCells().map(cell => (
              <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
\`\`\`

---

## Markdown Rendering

### React Markdown
**What:** Render Markdown in React.

**Install:**
\`\`\`bash
npm install react-markdown
\`\`\`

**Why:** Safe markdown rendering, customizable with plugins.

\`\`\`tsx
import ReactMarkdown from 'react-markdown';

function MarkdownPreview({ content }: { content: string }) {
  return <ReactMarkdown>{content}</ReactMarkdown>;
}
\`\`\`

---

### Syntax Highlighting (Prism / Shiki)
\`\`\`bash
npm install react-syntax-highlighter
\`\`\`

\`\`\`tsx
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <SyntaxHighlighter language={language} style={oneDark}>
      {code}
    </SyntaxHighlighter>
  );
}
\`\`\`

---

## Toast / Notifications

### Sonner
**What:** Modern toast library by the creator of Vercel.

**Install:**
\`\`\`bash
npm install sonner
\`\`\`

**Why:** Beautiful, minimal, supports promises.

\`\`\`tsx
import { Toaster, toast } from 'sonner';

function App() {
  return (
    <>
      <Toaster />
      <button onClick={() => toast.success('Saved!')}>Save</button>
      <button onClick={() => toast.error('Failed!')}>Error</button>
      <button onClick={() => toast.promise(fetch('/api/save'), {
        loading: 'Saving...',
        success: 'Done!',
        error: 'Failed!',
      })}>Save with Promise</button>
    </>
  );
}
\`\`\`

---

### React Hot Toast
**What:** Smoking hot toast notifications.

**Install:**
\`\`\`bash
npm install react-hot-toast
\`\`\`

**Why:** Lightweight, customizable, animations.

\`\`\`tsx
import toast, { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster />
      <button onClick={() => toast.success('Great!')}>Click</button>
      <button onClick={() => toast.error('Oops!')}>Error</button>
    </>
  );
}
\`\`\`

---

## Testing

### Vitest + React Testing Library
**What:** Unit and component testing.

**Install:**
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
\`\`\`

**Why:** Fast (Vite-powered), follows user behavior, not implementation.

\`\`\`tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Counter from './Counter';

describe('Counter', () => {
  it('increments count on click', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('+1'));
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('resets count', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('+1'));
    fireEvent.click(screen.getByText('+1'));
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });
});
\`\`\`

---

## Quick Reference — When to Use What

| Need | Library | Why |
|------|---------|-----|
| Simple state | useState/useReducer | Built-in, no install |
| Global state | Zustand | Simple, no boilerplate |
| Complex global state | Redux Toolkit | Best for large apps |
| Derived state | Jotai | Atoms, minimal |
| Data fetching | TanStack Query | Caching, background refetch |
| Simple fetching | SWR | Lightweight |
| HTTP requests | Axios | Interceptors, better API |
| Routing | React Router | Standard, feature-rich |
| Forms | React Hook Form + Zod | Fast, type-safe validation |
| UI Components | shadcn/ui | Copy-paste, Tailwind |
| Accessibility | Radix UI | Unstyled, accessible |
| Enterprise UI | Ant Design / MUI | Lots of components |
| Styling | Tailwind CSS | Utility-first, fast |
| CSS-in-JS | Styled Components | Scoped, dynamic |
| Animation | Framer Motion | Simple API, smooth |
| Icons | Lucide React | 1500+ icons, tree-shakeable |
| Dates | date-fns | Modern, tree-shakeable |
| Utilities | Lodash | 300+ utility functions |
| Tables | TanStack Table | Headless, full control |
| Toasts | Sonner | Modern, beautiful |
| Testing | Vitest + RTL | Fast, behavior-based |`,
    },
  ],
  nextjs: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Next.js Installation & Setup

## Create New App
\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## App Router vs Pages Router
- **App Router** (recommended) — \`app/\` directory, React Server Components
- **Pages Router** — \`pages/\` directory, traditional approach

## Project Structure (App Router)
\`\`\`
app/
  layout.tsx    # Root layout
  page.tsx      # Home page (/)
  about/
    page.tsx    # /about
  api/
    route.ts    # API routes
\`\`\`

## Key Files
- \`next.config.ts\` — Next.js configuration
- \`tailwind.config.ts\` — Tailwind CSS config
- \`.env.local\` — Environment variables
\`\`\``,
    },
    {
      title: "Routing & Pages",
      slug: "routing-pages",
      category: "basics",
      order: 1,
      content: `# Routing & Pages

## File-Based Routing
\`\`\`
app/
  page.tsx          → /
  about/page.tsx    → /about
  blog/[slug]/page.tsx → /blog/:slug
\`\`\`

## Dynamic Routes
\`\`\`tsx
// app/blog/[slug]/page.tsx
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
\`\`\`

## Layouts
\`\`\`tsx
// app/layout.tsx — wraps all pages
export default function Layout({ children }) {
  return (
    <html>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
\`\`\`

## Loading & Error
\`\`\`tsx
// app/loading.tsx — loading UI
export default function Loading() {
  return <div>Loading...</div>;
}

// app/error.tsx — error boundary
"use client";
export default function Error({ error, reset }) {
  return <button onClick={() => reset()}>Try again</button>;
}
\`\`\``,
    },
    {
      title: "Data Fetching",
      slug: "data-fetching",
      category: "advanced",
      order: 2,
      content: `# Data Fetching

## Server Components (default)
\`\`\`tsx
async function Page() {
  const res = await fetch("https://api.example.com/posts");
  const posts = await res.json();

  return (
    <ul>
      {posts.map(post => <li key={post.id}>{post.title}</li>)}
    </ul>
  );
}
\`\`\`

## Server Actions
\`\`\`tsx
async function createPost(formData: FormData) {
  "use server";
  const title = formData.get("title");
  await db.posts.create({ data: { title } });
  revalidatePath("/posts");
}

<form action={createPost}>
  <input name="title" />
  <button type="submit">Create</button>
</form>
\`\`\`

## Route Handlers (API)
\`\`\`tsx
// app/api/posts/route.ts
export async function GET() {
  const posts = await db.posts.findMany();
  return Response.json(posts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const post = await db.posts.create({ data: body });
  return Response.json(post, { status: 201 });
}
\`\`\``,
    },
  ],
  nodejs: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Node.js Installation & Setup

## Install
1. Download from [nodejs.org](https://nodejs.org)
2. Or use nvm:
\`\`\`bash
nvm install --lts
nvm use --lts
\`\`\`

## Verify
\`\`\`bash
node --version
npm --version
\`\`\`

## Your First Script
\`\`\`javascript
// hello.js
console.log("Hello from Node.js!");
\`\`\`

\`\`\`bash
node hello.js
\`\`\`

## Package Manager
\`\`\`bash
npm init -y
npm install express
npm install -D typescript @types/node
\`\`\`

## npm Scripts (package.json)
\`\`\`json
{
  "scripts": {
    "dev": "node --watch src/index.js",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
\`\`\``,
    },
    {
      title: "Modules & NPM",
      slug: "modules-npm",
      category: "basics",
      order: 1,
      content: `# Modules & NPM

## ES Modules
\`\`\`javascript
import express from "express";
export function helper() { ... }
export default app;
\`\`\`

## CommonJS
\`\`\`javascript
const express = require("express");
module.exports = { helper };
\`\`\`

## Package.json
\`\`\`json
{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "express": "^4.18.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
\`\`\`

## Useful npm Commands
\`\`\`bash
npm install express          # add dependency
npm install -D jest           # dev dependency
npm update                   # update packages
npm run <script>             # run script
npx <package>                # run without installing
\`\`\``,
    },
    {
      title: "File System & Streams",
      slug: "file-system-streams",
      category: "advanced",
      order: 2,
      content: `# File System & Streams

## Reading Files
\`\`\`javascript
import { readFile, readFileSync } from "fs/promises";

// Async
const data = await readFile("file.txt", "utf-8");

// Sync
const data = readFileSync("file.txt", "utf-8");
\`\`\`

## Writing Files
\`\`\`javascript
import { writeFile } from "fs/promises";

await writeFile("output.txt", "Hello, World!");
\`\`\`

## Directory Operations
\`\`\`javascript
import { mkdir, readdir, stat } from "fs/promises";

await mkdir("photos", { recursive: true });
const files = await readdir(".");
\`\`\`

## Streams
\`\`\`javascript
import { createReadStream, createWriteStream } from "fs";

const readStream = createReadStream("large-file.txt");
const writeStream = createWriteStream("copy.txt");
readStream.pipe(writeStream);
\`\`\``,
    },
  ],
  express: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Express.js Installation & Setup

## Install
\`\`\`bash
npm init -y
npm install express
\`\`\`

## Your First Server
\`\`\`javascript
import express from "express";
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});
\`\`\`

## Project Structure
\`\`\`
src/
  index.js
  routes/
    users.js
  middleware/
    auth.js
  models/
    User.js
\`\`\``,
    },
    {
      title: "Routing & Middleware",
      slug: "routing-middleware",
      category: "basics",
      order: 1,
      content: `# Routing & Middleware

## Route Methods
\`\`\`javascript
app.get("/users", (req, res) => { ... });
app.post("/users", (req, res) => { ... });
app.put("/users/:id", (req, res) => { ... });
app.delete("/users/:id", (req, res) => { ... });
\`\`\`

## Route Parameters
\`\`\`javascript
app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({ userId: id });
});
\`\`\`

## Middleware
\`\`\`javascript
// Built-in
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom
function logger(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  next();
}
app.use(logger);
\`\`\`

## Router
\`\`\`javascript
import { Router } from "express";
const router = Router();

router.get("/", (req, res) => { ... });
router.post("/", (req, res) => { ... });

app.use("/api/users", router);
\`\`\``,
    },
    {
      title: "Error Handling & API Patterns",
      slug: "error-handling-api",
      category: "advanced",
      order: 2,
      content: `# Error Handling & API Patterns

## Error Handling Middleware
\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});
\`\`\`

## Async Error Handling
\`\`\`javascript
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/users", asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json(users);
}));
\`\`\`

## REST API Pattern
\`\`\`
GET    /api/users       → list all
GET    /api/users/:id   → get one
POST   /api/users       → create
PUT    /api/users/:id   → update
DELETE /api/users/:id   → delete
\`\`\`

## CORS
\`\`\`javascript
import cors from "cors";
app.use(cors({ origin: "http://localhost:3000" }));
\`\`\``,
    },
  ],
  django: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Django Installation & Setup

## Install
\`\`\`bash
pip install django
\`\`\`

## Create Project
\`\`\`bash
django-admin startproject myproject
cd myproject
python manage.py runserver
\`\`\`

## Create App
\`\`\`bash
python manage.py startapp blog
\`\`\`

## Project Structure
\`\`\`
myproject/
  manage.py
  myproject/
    settings.py
    urls.py
  blog/
    models.py
    views.py
    urls.py
    admin.py
\`\`\`

## Register App
\`\`\`python
# settings.py
INSTALLED_APPS = [
    ...
    'blog',
]
\`\`\``,
    },
    {
      title: "Models & Database",
      slug: "models-database",
      category: "basics",
      order: 1,
      content: `# Models & Database

## Defining Models
\`\`\`python
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.title
\`\`\`

## Migrations
\`\`\`bash
python manage.py makemigrations
python manage.py migrate
\`\`\`

## QuerySet API
\`\`\`python
# Get all
posts = Post.objects.all()

# Filter
posts = Post.objects.filter(author=user)

# Get single
post = Post.objects.get(id=1)

# Create
post = Post.objects.create(title="Hello", content="World")

# Update
post.title = "Updated"
post.save()

# Delete
post.delete()
\`\`\``,
    },
    {
      title: "Views & Templates",
      slug: "views-templates",
      category: "advanced",
      order: 2,
      content: `# Views & Templates

## Function-Based Views
\`\`\`python
from django.shortcuts import render, get_object_or_404

def post_list(request):
    posts = Post.objects.all()
    return render(request, "blog/post_list.html", {"posts": posts})

def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk)
    return render(request, "blog/post_detail.html", {"post": post})
\`\`\`

## Class-Based Views
\`\`\`python
from django.views.generic import ListView, DetailView

class PostListView(ListView):
    model = Post
    template_name = "blog/post_list.html"
    context_object_name = "posts"
\`\`\`

## URL Patterns
\`\`\`python
from django.urls import path
from . import views

urlpatterns = [
    path("", views.post_list, name="post_list"),
    path("<int:pk>/", views.post_detail, name="post_detail"),
]
\`\`\`

## Templates
\`\`\`html
{% extends "base.html" %}
{% block content %}
  {% for post in posts %}
    <h2>{{ post.title }}</h2>
    <p>{{ post.content|truncatewords:30 }}</p>
  {% endfor %}
{% endblock %}
\`\`\``,
    },
  ],
  flask: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Flask Installation & Setup

## Install
\`\`\`bash
pip install flask
\`\`\`

## Your First App
\`\`\`python
from flask import Flask
app = Flask(__name__)

@app.route("/")
def hello():
    return "Hello, World!"

if __name__ == "__main__":
    app.run(debug=True)
\`\`\`

## Project Structure
\`\`\`
myapp/
  app.py
  templates/
  static/
  requirements.txt
\`\`\`

## Run
\`\`\`bash
python app.py
# or
flask --app app run --debug
\`\`\``,
    },
    {
      title: "Routes & Templates",
      slug: "routes-templates",
      category: "basics",
      order: 1,
      content: `# Routes & Templates

## Routes
\`\`\`python
@app.route("/")
def home():
    return "Home page"

@app.route("/user/<name>")
def user(name):
    return f"Hello, {name}!"

@app.route("/post", methods=["GET", "POST"])
def post():
    if request.method == "POST":
        title = request.form["title"]
        return redirect(url_for("home"))
    return render_template("post.html")
\`\`\`

## Templates (Jinja2)
\`\`\`html
<!-- templates/base.html -->
<!DOCTYPE html>
<html>
<head><title>{% block title %}{% endblock %}</title></head>
<body>
  {% block content %}{% endblock %}
</body>
</html>

<!-- templates/home.html -->
{% extends "base.html" %}
{% block content %}
  <h1>{{ title }}</h1>
{% endblock %}
\`\`\`

## Forms
\`\`\`python
from flask_wtf import FlaskForm
from wtforms import StringField, SubmitField

class PostForm(FlaskForm):
    title = StringField("Title")
    submit = SubmitField("Submit")
\`\`\``,
    },
  ],
  tailwind: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Tailwind CSS Installation & Setup

## Install with PostCSS
\`\`\`bash
npm install -D tailwindcss @tailwindcss/postcss
\`\`\`

## postcss.config.mjs
\`\`\`javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
\`\`\`

## globals.css
\`\`\`css
@import "tailwindcss";
\`\`\`

## CDN (quick start)
\`\`\`html
<script src="https://cdn.tailwindcss.com"></script>
\`\`\`

## VS Code Extension
Install "Tailwind CSS IntelliSense" for autocomplete.
\`\`\``,
    },
    {
      title: "Core Concepts",
      slug: "core-concepts",
      category: "basics",
      order: 1,
      content: `# Core Concepts

## Utility-First Approach
\`\`\`html
<!-- Instead of custom CSS classes -->
<div class="p-4 bg-white rounded-lg shadow-md">
  <h2 class="text-xl font-bold text-gray-900">Title</h2>
  <p class="text-gray-600 mt-2">Description</p>
</div>
\`\`\`

## Common Utilities
\`\`\`html
<!-- Layout -->
<div class="flex items-center justify-between">

<!-- Spacing -->
<div class="p-4 m-2 px-6 py-3">

<!-- Typography -->
<h1 class="text-2xl font-bold text-center">

<!-- Colors -->
<div class="bg-blue-500 text-white hover:bg-blue-600">

<!-- Borders -->
<div class="border border-gray-300 rounded-lg">

<!-- Responsive -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
\`\`\`

## Dark Mode
\`\`\`html
<div class="bg-white dark:bg-gray-900 text-black dark:text-white">
\`\`\``,
    },
    {
      title: "Customization & Config",
      slug: "customization-config",
      category: "advanced",
      order: 2,
      content: `# Customization & Config

## tailwind.config.js (v3)
\`\`\`javascript
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        accent: "#f59e0b",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
\`\`\`

## @apply (CSS classes from utilities)
\`\`\`css
.btn {
  @apply px-4 py-2 bg-blue-500 text-white rounded-lg
         hover:bg-blue-600 transition-colors;
}
\`\`\`

## Animations
\`\`\`html
<div class="animate-spin">...</div>
<div class="animate-pulse">...</div>
<div class="transition-all duration-300 ease-in-out">
\`\`\`
\`\`\`css
@keyframes slide-in {
  from { transform: translateY(-10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}
\`\`\``,
    },
  ],
  mongodb: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# MongoDB Installation & Setup

## MongoDB Atlas (Cloud - Recommended)
1. Create free account at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a cluster
3. Get connection string
4. Use in your app:
\`\`\`javascript
const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://user:pass@cluster.mongodb.net/mydb");
\`\`\`

## Local Install
### Windows
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run installer
3. Start service

### Linux
\`\`\`bash
sudo apt install mongodb
sudo systemctl start mongodb
\`\`\`

## MongoDB Shell
\`\`\`bash
mongosh
# or
mongo
\`\`\`

## Compass (GUI)
Download MongoDB Compass from [mongodb.com/products/compass](https://www.mongodb.com/products/compass)
\`\`\``,
    },
    {
      title: "CRUD Operations",
      slug: "crud-operations",
      category: "basics",
      order: 1,
      content: `# CRUD Operations

## Insert
\`\`\`javascript
// Insert one
db.users.insertOne({ name: "Alice", age: 25 });

// Insert many
db.users.insertMany([
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 }
]);
\`\`\`

## Find
\`\`\`javascript
// Find all
db.users.find();

// Find one
db.users.findOne({ name: "Alice" });

// Find with conditions
db.users.find({ age: { $gte: 25 } });

// Projection (select fields)
db.users.find({}, { name: 1, age: 1, _id: 0 });
\`\`\`

## Update
\`\`\`javascript
// Update one
db.users.updateOne(
  { name: "Alice" },
  { $set: { age: 26 } }
);

// Update many
db.users.updateMany(
  { age: { $lt: 30 } },
  { $inc: { age: 1 } }
);
\`\`\`

## Delete
\`\`\`javascript
db.users.deleteOne({ name: "Alice" });
db.users.deleteMany({ age: { $gte: 30 } });
\`\`\``,
    },
    {
      title: "Schema Design with Mongoose",
      slug: "schema-design",
      category: "basics",
      order: 2,
      content: `# Schema Design with Mongoose

## Define Schema
\`\`\`javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true },
  age: { type: Number, min: 0 },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  createdAt: { type: Date, default: Date.now }
});
\`\`\`

## Create Model
\`\`\`javascript
const User = mongoose.model("User", userSchema);

// Use it
const user = new User({ name: "Alice", email: "alice@example.com" });
await user.save();
\`\`\`

## Virtual Fields
\`\`\`javascript
userSchema.virtual("displayName").get(function() {
  return \`\${this.name} (\${this.role})\`;
});
\`\`\`

## Instance Methods
\`\`\`javascript
userSchema.methods.isAdult = function() {
  return this.age >= 18;
};
\`\`\`

## Static Methods
\`\`\`javascript
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email });
};
\`\`\``,
    },
    {
      title: "Querying & Aggregation",
      slug: "querying-aggregation",
      category: "advanced",
      order: 3,
      content: `# Querying & Aggregation

## Query Operators
\`\`\`javascript
// Comparison
db.users.find({ age: { $gt: 25 } });     // greater than
db.users.find({ age: { $gte: 25 } });    // greater or equal
db.users.find({ age: { $in: [25, 30] } }); // in array

// Logical
db.users.find({ $and: [{ age: { $gte: 25 } }, { role: "admin" }] });
db.users.find({ $or: [{ age: { $lt: 20 } }, { age: { $gt: 60 } }] });

// Text search
db.users.createIndex({ name: "text" });
db.users.find({ $text: { $search: "alice" } });
\`\`\`

## Sorting & Pagination
\`\`\`javascript
db.users.find().sort({ age: -1 });        // descending
db.users.find().skip(10).limit(10);       // page 2
\`\`\`

## Aggregation Pipeline
\`\`\`javascript
db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" },
      orderCount: { $sum: 1 }
  }},
  { $sort: { totalSpent: -1 } },
  { $limit: 10 }
]);
\`\`\`

## Population (joins)
\`\`\`javascript
const posts = await Post.find().populate("author", "name email");
\`\`\``,
    },
  ],
  postgresql: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# PostgreSQL Installation & Setup

## Windows
1. Download from [postgresql.org](https://www.postgresql.org/download/windows/)
2. Run installer, set password
3. Connect: \`psql -U postgres\`

## macOS
\`\`\`bash
brew install postgresql@16
brew services start postgresql@16
psql postgres
\`\`\`

## Linux
\`\`\`bash
sudo apt install postgresql postgresql-contrib
sudo -u postgres psql
\`\`\`

## Create Database
\`\`\`sql
CREATE DATABASE myapp;
\\c myapp
\`\`\`

## pgAdmin (GUI)
Download from postgresql.org — web-based admin tool.

## Connection String
\`\`\`
postgresql://username:password@localhost:5432/mydb
\`\`\``,
    },
    {
      title: "PostgreSQL Basics",
      slug: "basics",
      category: "basics",
      order: 1,
      content: `# PostgreSQL Basics

## Data Types
\`\`\`sql
-- Numeric
INTEGER, BIGINT, SMALLINT
DECIMAL(10,2), NUMERIC
REAL, DOUBLE PRECISION

-- Text
CHAR(10), VARCHAR(100), TEXT

-- Date/Time
DATE, TIME, TIMESTAMP, TIMESTAMPTZ

-- Boolean
BOOLEAN

-- JSON
JSON, JSONB  -- JSONB is indexed and faster
\`\`\`

## Creating Tables
\`\`\`sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    profile JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

## UPSERT (Insert or Update)
\`\`\`sql
INSERT INTO users (name, email)
VALUES ('Alice', 'alice@example.com')
ON CONFLICT (email)
DO UPDATE SET name = EXCLUDED.name;
\`\`\`

## Returning Clause
\`\`\`sql
INSERT INTO users (name, email)
VALUES ('Bob', 'bob@example.com')
RETURNING id, name;
\`\`\``,
    },
    {
      title: "Advanced Features",
      slug: "advanced-features",
      category: "advanced",
      order: 2,
      content: `# Advanced Features

## JSON Queries
\`\`\`sql
-- JSONB operators
SELECT * FROM users WHERE profile->>'age' = '25';
SELECT * FROM users WHERE profile @> '{"role": "admin"}';
\`\`\`

## CTEs (Common Table Expressions)
\`\`\`sql
WITH active_users AS (
    SELECT id, name FROM users WHERE status = 'active'
)
SELECT * FROM active_users;
\`\`\`

## Window Functions
\`\`\`sql
SELECT
    name,
    salary,
    RANK() OVER (ORDER BY salary DESC) as rank,
    AVG(salary) OVER () as avg_salary
FROM employees;
\`\`\`

## Indexes
\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_profile ON users USING GIN(profile);
\`\`\`

## Transactions
\`\`\`sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
\`\`\``,
    },
  ],
  mysql: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# MySQL Installation & Setup

## Windows
1. Download MySQL Installer from [dev.mysql.com](https://dev.mysql.com/downloads/installer/)
2. Run installer, set root password
3. Verify: \`mysql -u root -p\`

## Linux
\`\`\`bash
sudo apt install mysql-server
sudo mysql_secure_installation
mysql -u root -p
\`\`\`

## macOS
\`\`\`bash
brew install mysql
brew services start mysql
mysql -u root -p
\`\`\`

## GUI Tools
- MySQL Workbench (official)
- DBeaver (free, universal)
- HeidiSQL (Windows)

## Connection
\`\`\`bash
mysql -h localhost -u root -p mydb
\`\`\``,
    },
    {
      title: "MySQL Basics",
      slug: "basics",
      category: "basics",
      order: 1,
      content: `# MySQL Basics

## Create Database & Table
\`\`\`sql
CREATE DATABASE mydb;
USE mydb;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    age INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

## CRUD Operations
\`\`\`sql
-- Insert
INSERT INTO users (name, email, age)
VALUES ('Alice', 'alice@example.com', 25);

-- Select
SELECT * FROM users WHERE age > 25 ORDER BY name;

-- Update
UPDATE users SET age = 26 WHERE id = 1;

-- Delete
DELETE FROM users WHERE id = 1;
\`\`\`

## Useful Queries
\`\`\`sql
-- Count
SELECT COUNT(*) FROM users;

-- Distinct
SELECT DISTINCT age FROM users;

-- LIKE
SELECT * FROM users WHERE name LIKE '%alice%';

-- IN
SELECT * FROM users WHERE id IN (1, 2, 3);

-- LIMIT
SELECT * FROM users LIMIT 10 OFFSET 20;
\`\`\``,
    },
    {
      title: "Joins & Indexes",
      slug: "joins-indexes",
      category: "advanced",
      order: 2,
      content: `# Joins & Indexes

## Joins
\`\`\`sql
-- INNER JOIN
SELECT u.name, p.title
FROM users u
INNER JOIN posts p ON u.id = p.user_id;

-- LEFT JOIN
SELECT u.name, p.title
FROM users u
LEFT JOIN posts p ON u.id = p.user_id;

-- SELF JOIN
SELECT a.name, b.name AS manager
FROM employees a
INNER JOIN employees b ON a.manager_id = b.id;
\`\`\`

## Indexes
\`\`\`sql
-- Single column
CREATE INDEX idx_email ON users(email);

-- Composite
CREATE INDEX idx_name_age ON users(name, age);

-- Full text
CREATE FULLTEXT INDEX idx_content ON posts(title, content);

SELECT * FROM posts WHERE MATCH(title, content) AGAINST('javascript');
\`\`\`

## Performance
\`\`\`sql
EXPLAIN SELECT * FROM users WHERE email = 'alice@example.com';
ANALYZE TABLE users;
\`\`\``,
    },
  ],
  redis: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Redis Installation & Setup

## Windows
Download from [github.com/microsoftarchive/redis](https://github.com/microsoftarchive/redis/releases)

## macOS
\`\`\`bash
brew install redis
brew services start redis
\`\`\`

## Linux
\`\`\`bash
sudo apt install redis-server
sudo systemctl start redis
\`\`\`

## Verify
\`\`\`bash
redis-cli ping
# Should return: PONG
\`\`\`

## Connect
\`\`\`bash
redis-cli
\`\`\`

## Node.js Client
\`\`\`bash
npm install redis
\`\`\`

\`\`\`javascript
import { createClient } from "redis";
const client = createClient();
await client.connect();
\`\`\``,
    },
    {
      title: "Data Types & Commands",
      slug: "data-types-commands",
      category: "basics",
      order: 1,
      content: `# Data Types & Commands

## Strings
\`\`\`bash
SET name "Alice"
GET name            # "Alice"
SET counter 0
INCR counter        # 1
INCRBY counter 5    # 6
EXPIRE name 300     # expire in 5 min
\`\`\`

## Hashes (objects)
\`\`\`bash
HSET user:1 name "Alice" age 25
HGET user:1 name    # "Alice"
HGETALL user:1      # all fields
HDEL user:1 age
\`\`\`

## Lists
\`\`\`bash
LPUSH queue "task1"
RPUSH queue "task2"
LPOP queue           # "task1"
LRANGE queue 0 -1    # all items
LLEN queue           # length
\`\`\`

## Sets
\`\`\`bash
SADD tags "javascript" "react" "node"
SMEMBERS tags        # all members
SISMEMBER tags "react"  # 1 (exists)
SREM tags "react"
\`\`\`

## Sorted Sets
\`\`\`bash
ZADD leaderboard 100 "player1"
ZADD leaderboard 200 "player2"
ZRANGE leaderboard 0 -1 WITHSCORES
ZRANK leaderboard "player1"
\`\`\``,
    },
    {
      title: "Use Cases & Patterns",
      slug: "use-cases-patterns",
      category: "advanced",
      order: 2,
      content: `# Use Cases & Patterns

## Caching
\`\`\`javascript
async function getUser(id) {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);

  const user = await db.users.findById(id);
  await redis.setEx(\`user:\${id}\`, 3600, JSON.stringify(user));
  return user;
}
\`\`\`

## Rate Limiting
\`\`\`javascript
async function checkRateLimit(ip, limit = 100) {
  const key = \`rate:\${ip}\`;
  const count = await redis.incr(key);
  if (count === 1) {
    await redis.expire(key, 60); // 1 minute window
  }
  return count <= limit;
}
\`\`\`

## Session Store
\`\`\`javascript
// Express session with Redis
import session from "express-session";
import RedisStore from "connect-redis";

app.use(session({
  store: new RedisStore({ client: redis }),
  secret: "secret",
  resave: false,
}));
\`\`\`

## Pub/Sub
\`\`\`javascript
// Publisher
await redis.publish("notifications", "New message!");

// Subscriber
redis.subscribe("notifications", (message) => {
  console.log("Received:", message);
});
\`\`\``,
    },
  ],
  docker: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Docker Installation & Setup

## Install
1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Start Docker Desktop
3. Verify: \`docker --version\` and \`docker-compose --version\`

## Your First Container
\`\`\`bash
docker run hello-world
\`\`\`

## Run Ubuntu
\`\`\`bash
docker run -it ubuntu bash
\`\`\`

## Key Concepts
- **Image** — blueprint for a container
- **Container** — running instance of an image
- **Dockerfile** — instructions to build an image
- **Docker Hub** — registry of public images
\`\`\``,
    },
    {
      title: "Dockerfile & Images",
      slug: "dockerfile-images",
      category: "basics",
      order: 1,
      content: `# Dockerfile & Images

## Dockerfile Example
\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "src/index.js"]
\`\`\`

## Build Image
\`\`\`bash
docker build -t myapp:latest .
\`\`\`

## Run Container
\`\`\`bash
docker run -d -p 3000:3000 --name myapp myapp:latest
\`\`\`

## Useful Commands
\`\`\`bash
docker images             # list images
docker ps                 # running containers
docker ps -a              # all containers
docker logs myapp         # view logs
docker exec -it myapp sh  # shell into container
docker stop myapp         # stop container
docker rm myapp           # remove container
docker rmi myapp          # remove image
\`\`\``,
    },
    {
      title: "Docker Compose",
      slug: "docker-compose",
      category: "advanced",
      order: 2,
      content: `# Docker Compose

## docker-compose.yml
\`\`\`yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/mydb
    depends_on:
      - mongo

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
\`\`\`

## Commands
\`\`\`bash
docker-compose up          # start all
docker-compose up -d       # start in background
docker-compose down        # stop all
docker-compose logs -f     # follow logs
docker-compose ps          # list services
docker-compose build       # rebuild images
\`\`\`

## Multi-Stage Build
\`\`\`dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]
\`\`\``,
    },
  ],
  git: [
    {
      title: "Installation & Setup",
      slug: "installation",
      category: "installation",
      order: 0,
      content: `# Git Installation & Setup

## Install
1. Download from [git-scm.com](https://git-scm.com/downloads)
2. Verify: \`git --version\`

## First-Time Setup
\`\`\`bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
\`\`\`

## Create Repository
\`\`\`bash
git init                 # new repo
git clone <url>          # clone existing
\`\`\`

## Basic Workflow
\`\`\`bash
git status               # check status
git add .                # stage all changes
git commit -m "message"  # commit
git push                 # push to remote
git pull                 # pull from remote
\`\`\``,
    },
    {
      title: "Branching & Merging",
      slug: "branching-merging",
      category: "basics",
      order: 1,
      content: `# Branching & Merging

## Branches
\`\`\`bash
git branch               # list branches
git branch feature       # create branch
git checkout feature     # switch branch
git checkout -b feature  # create + switch
git branch -d feature    # delete branch
\`\`\`

## Merging
\`\`\`bash
git checkout main
git merge feature        # merge feature into main
\`\`\`

## Merge Conflicts
1. Open conflicted file
2. Look for \`<<<<<<<\`, \`=======\`, \`>>>>>>>\`
3. Choose correct code
4. \`git add . && git commit\`

## Rebase
\`\`\`bash
git checkout feature
git rebase main          # replay feature on top of main
\`\`\`

## GitHub Flow
\`\`\`
1. Create branch from main
2. Make changes & commit
3. Push branch & create PR
4. Review & merge
\`\`\``,
    },
    {
      title: "Advanced Git",
      slug: "advanced-git",
      category: "advanced",
      order: 2,
      content: `# Advanced Git

## Stashing
\`\`\`bash
git stash                # stash changes
git stash list           # list stashes
git stash pop            # apply latest stash
git stash drop           # delete stash
\`\`\`

## Cherry-Pick
\`\`\`bash
git cherry-pick abc123   # apply specific commit
\`\`\`

## Interactive Rebase
\`\`\`bash
git rebase -i HEAD~5     # edit last 5 commits
\`\`\`
Choose: pick, squash, edit, drop

## Reset
\`\`\`bash
git reset --soft HEAD~1  # undo commit, keep changes staged
git reset --mixed HEAD~1 # undo commit, keep changes unstaged
git reset --hard HEAD~1  # undo commit, discard changes
\`\`\`

## .gitignore
\`\`\`
node_modules/
.env
dist/
*.log
.DS_Store
\`\`\`

## Git Hooks (husky)
\`\`\`bash
npx husky init
# .husky/pre-commit
npm run lint
\`\`\``,
    },
  ],
};

const projects: Record<string, ProjectEntry[]> = {
  javascript: [
    {
      title: "Todo App",
      slug: "todo-app",
      description: "An interactive todo list with add, delete, and mark complete features.",
      difficulty: "beginner",
      content: `# Todo App

## Features
- Add new todos
- Mark as complete
- Delete todos
- Filter by status
- Local storage persistence

## Key Concepts
- DOM manipulation
- Event listeners
- Local storage
- Array methods (filter, map)

## Steps
1. Create the HTML structure
2. Style with CSS
3. Add todo functionality with JS
4. Implement local storage
5. Add filtering`,
    },
    {
      title: "Weather App",
      slug: "weather-app",
      description: "Fetch and display weather data from an API.",
      difficulty: "intermediate",
      content: `# Weather App

## Features
- Search by city name
- Display current weather
- Temperature unit toggle
- Weather icons

## Key Concepts
- Fetch API / async-await
- API integration
- Error handling
- Dynamic DOM updates

## API
Use OpenWeatherMap free tier:
\`\`\`
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}
\`\`\`

## Steps
1. Get API key from OpenWeatherMap
2. Create search input UI
3. Fetch data on form submit
4. Display weather info
5. Handle errors gracefully`,
    },
    {
      title: "Chat Application",
      slug: "chat-application",
      description: "Real-time chat using WebSockets with Socket.io.",
      difficulty: "advanced",
      content: `# Chat Application

## Features
- Real-time messaging
- Multiple chat rooms
- User nicknames
- Online user list
- Typing indicators

## Tech Stack
- Frontend: Vanilla JS + Socket.io client
- Backend: Node.js + Express + Socket.io

## Key Concepts
- WebSockets
- Event-driven architecture
- Real-time communication
- Broadcasting messages

## Steps
1. Set up Express server with Socket.io
2. Create chat UI
3. Implement user connection/disconnection
4. Add room functionality
5. Add typing indicators`,
    },
  ],
  python: [
    {
      title: "Web Scraper",
      slug: "web-scraper",
      description: "Scrape data from websites using BeautifulSoup and requests.",
      difficulty: "beginner",
      content: `# Web Scraper

## Features
- Fetch web pages
- Parse HTML content
- Extract specific data
- Save to CSV

## Requirements
\`\`\`bash
pip install requests beautifulsoup4
\`\`\`

## Key Concepts
- HTTP requests
- HTML parsing
- CSS selectors
- File I/O

## Steps
1. Install dependencies
2. Fetch the target URL
3. Parse HTML with BeautifulSoup
4. Extract data using selectors
5. Save results to CSV`,
    },
    {
      title: "CLI Calculator",
      slug: "cli-calculator",
      description: "A command-line calculator with multiple operations.",
      difficulty: "beginner",
      content: `# CLI Calculator

## Features
- Basic operations (+, -, *, /)
- Advanced operations (power, sqrt)
- History of calculations
- Input validation

## Key Concepts
- Functions
- Error handling (try/except)
- User input
- String formatting

## Steps
1. Create main loop
2. Parse user input
3. Implement operations
4. Add error handling
5. Store calculation history`,
    },
    {
      title: "REST API with Flask",
      slug: "rest-api-flask",
      description: "Build a REST API with Flask and SQLAlchemy.",
      difficulty: "intermediate",
      content: `# REST API with Flask

## Features
- CRUD endpoints
- JSON responses
- SQLite database
- Input validation
- Error handling

## Requirements
\`\`\`bash
pip install flask flask-sqlalchemy
\`\`\`

## Endpoints
\`\`\`
GET    /api/items       → list items
GET    /api/items/:id   → get item
POST   /api/items       → create item
PUT    /api/items/:id   → update item
DELETE /api/items/:id   → delete item
\`\`\`

## Steps
1. Set up Flask app
2. Define SQLAlchemy models
3. Create CRUD routes
4. Add error handling
5. Test with Postman`,
    },
  ],
  java: [
    {
      title: "Student Management System",
      slug: "student-management",
      description: "Console-based CRUD application for managing students.",
      difficulty: "beginner",
      content: `# Student Management System

## Features
- Add, view, update, delete students
- Search by ID or name
- Display all students
- Data persistence with file I/O

## Key Concepts
- Classes and objects
- ArrayList
- File I/O
- Console input/output

## Steps
1. Create Student class
2. Create StudentManager class
3. Implement CRUD operations
4. Add file persistence
5. Create main menu loop`,
    },
    {
      title: "Web API with Spring Boot",
      slug: "spring-boot-api",
      description: "Build a REST API using Spring Boot and JPA.",
      difficulty: "intermediate",
      content: `# Web API with Spring Boot

## Features
- RESTful endpoints
- JPA/Hibernate ORM
- H2/MySQL database
- Input validation
- Swagger documentation

## Requirements
- Java 17+
- Spring Boot 3.x
- Maven

## Steps
1. Create Spring Boot project
2. Define entity classes
3. Create repositories
4. Implement service layer
5. Add REST controllers
6. Configure database`,
    },
  ],
  cpp: [
    {
      title: "Student Record System",
      slug: "student-records",
      description: "File-based student record management system.",
      difficulty: "beginner",
      content: `# Student Record System

## Features
- Add, search, update, delete records
- File storage
- Sorted display
- Search by roll number

## Key Concepts
- Structures
- File I/O
- Arrays/vectors
- Functions

## Steps
1. Define Student struct
2. Implement file read/write
3. Create CRUD functions
4. Build menu-driven interface
5. Add sorting`,
    },
    {
      title: "Snake Game (Console)",
      slug: "snake-game",
      description: "Classic snake game in the console.",
      difficulty: "intermediate",
      content: `# Snake Game (Console)

## Features
- Snake movement with WASD
- Food spawning
- Score tracking
- Game over on collision

## Key Concepts
- 2D arrays
- Game loop
- Keyboard input
- Console rendering

## Steps
1. Create game board
2. Implement snake movement
3. Add food spawning
4. Check collision detection
5. Track and display score`,
    },
  ],
  typescript: [
    {
      title: "Type-Safe Todo API",
      slug: "typed-todo-api",
      description: "A fully typed REST API with TypeScript and Express.",
      difficulty: "intermediate",
      content: `# Type-Safe Todo API

## Features
- Full TypeScript typing
- Express REST API
- In-memory storage
- Request validation
- Error handling middleware

## Key Concepts
- TypeScript interfaces
- Generics
- Type guards
- Express middleware

## Steps
1. Set up Express with TypeScript
2. Define Todo interface
3. Create typed routes
4. Add validation middleware
5. Implement error handling`,
    },
  ],
  csharp: [
    {
      title: "Console Todo App",
      slug: "console-todo",
      description: "A console-based todo list with JSON persistence.",
      difficulty: "beginner",
      content: `# Console Todo App

## Features
- Add, complete, delete tasks
- JSON file persistence
- Color-coded output
- Due dates

## Key Concepts
- C# classes
- JSON serialization
- File I/O
- LINQ

## Steps
1. Create Todo class
2. Implement JSON storage
3. Build console UI
4. Add CRUD operations
5. Test with sample data`,
    },
  ],
  go: [
    {
      title: "REST API",
      slug: "rest-api",
      description: "Build a simple REST API with Go's net/http.",
      difficulty: "intermediate",
      content: `# REST API

## Features
- CRUD endpoints
- JSON responses
- In-memory storage
- Concurrent-safe

## Key Concepts
- net/http
- JSON encoding/decoding
- Goroutines for concurrency
- Sync mutex

## Steps
1. Set up HTTP server
2. Define handlers
3. Add JSON marshaling
4. Implement CRUD logic
5. Add error handling`,
    },
  ],
  rust: [
    {
      title: "CLI File Organizer",
      slug: "cli-file-organizer",
      description: "Organize files by extension using Rust's std::fs.",
      difficulty: "beginner",
      content: `# CLI File Organizer

## Features
- Sort files by extension
- Move files to categorized folders
- Dry-run mode
- Progress output

## Key Concepts
- File system operations
- Command-line arguments
- Error handling with Result
- Pattern matching

## Steps
1. Parse CLI arguments
2. Read directory contents
3. Categorize files by extension
4. Create destination folders
5. Move files`,
    },
  ],
  php: [
    {
      title: "Blog with Laravel",
      slug: "blog-laravel",
      description: "A full blog application using Laravel framework.",
      difficulty: "intermediate",
      content: `# Blog with Laravel

## Features
- Post CRUD
- User authentication
- Comment system
- Categories & tags
- Admin dashboard

## Requirements
- PHP 8.1+
- Composer
- MySQL

## Steps
1. Install Laravel
2. Set up database
3. Create models & migrations
4. Build controllers & views
5. Add authentication`,
    },
  ],
  sql: [
    {
      title: "Library Management DB",
      slug: "library-db",
      description: "Design and query a library management database.",
      difficulty: "beginner",
      content: `# Library Management DB

## Tables
- books (id, title, author_id, isbn, published_year)
- authors (id, name, country)
- members (id, name, email, join_date)
- loans (id, book_id, member_id, loan_date, return_date)

## Key Queries
- Find all books by an author
- List currently loaned books
- Find most popular books
- Member loan history
- Overdue books report

## Steps
1. Design schema
2. Create tables with constraints
3. Insert sample data
4. Write analytical queries
5. Create views for reports`,
    },
  ],
  react: [
    {
      title: "Expense Tracker",
      slug: "expense-tracker",
      description: "Track income and expenses with charts and categories.",
      difficulty: "beginner",
      content: `# Expense Tracker

## Features
- Add income/expenses
- Category filtering
- Balance display
- Transaction history
- Local storage

## Key Concepts
- Component composition
- useState for state
- Props drilling
- Conditional rendering

## Steps
1. Create App component
2. Build AddTransaction form
3. Build Balance display
4. Build TransactionList
5. Add local storage`,
    },
    {
      title: "Movie Search App",
      slug: "movie-search",
      description: "Search movies using the OMDB API.",
      difficulty: "intermediate",
      content: `# Movie Search App

## Features
- Search by title
- Display movie details
- Favorites list
- Responsive grid

## API
OMDB API: \`http://www.omdbapi.com/?apikey=YOUR_KEY\`

## Key Concepts
- useEffect for API calls
- Debounced search
- Custom hooks
- React Router

## Steps
1. Set up project with Vite
2. Create search component
3. Fetch movie data
4. Build movie card
5. Add favorites feature`,
    },
  ],
  nextjs: [
    {
      title: "Blog Platform",
      slug: "blog-platform",
      description: "A full-stack blog with server components and API routes.",
      difficulty: "intermediate",
      content: `# Blog Platform

## Features
- Server-rendered blog posts
- Markdown content
- API routes for CRUD
- Dynamic routing
- SEO-friendly

## Key Concepts
- App Router
- Server Components
- Server Actions
- Dynamic routes

## Steps
1. Set up Next.js project
2. Create blog layout
3. Define post schema
4. Build pages with data fetching
5. Add CRUD with Server Actions`,
    },
  ],
  nodejs: [
    {
      title: "Task Queue System",
      slug: "task-queue",
      description: "Background job processing with BullMQ and Redis.",
      difficulty: "advanced",
      content: `# Task Queue System

## Features
- Job enqueue/dequeue
- Retry logic
- Progress tracking
- Worker processes

## Tech Stack
- Node.js
- BullMQ
- Redis

## Key Concepts
- Asynchronous processing
- Message queues
- Job scheduling
- Error recovery

## Steps
1. Set up Redis connection
2. Define job types
3. Create queue producer
4. Create worker consumer
5. Add monitoring dashboard`,
    },
  ],
  express: [
    {
      title: "Authentication API",
      slug: "auth-api",
      description: "JWT-based authentication with refresh tokens.",
      difficulty: "intermediate",
      content: `# Authentication API

## Features
- Register/Login endpoints
- JWT access tokens
- Refresh tokens
- Password hashing (bcrypt)
- Protected routes

## Endpoints
\`\`\`
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
GET  /api/auth/me
\`\`\`

## Steps
1. Set up Express project
2. Create User model
3. Implement register/login
4. Add JWT middleware
5. Add refresh token logic`,
    },
  ],
  django: [
    {
      title: "E-commerce Store",
      slug: "ecommerce-store",
      description: "Full e-commerce with products, cart, and checkout.",
      difficulty: "advanced",
      content: `# E-commerce Store

## Features
- Product catalog
- Shopping cart
- User authentication
- Order management
- Admin panel

## Tech Stack
- Django + Django REST Framework
- PostgreSQL
- Redis (caching)

## Steps
1. Set up Django project
2. Create product models
3. Build API endpoints
4. Implement cart logic
5. Add checkout flow`,
    },
  ],
  flask: [
    {
      title: "URL Shortener",
      slug: "url-shortener",
      description: "Shorten URLs with analytics tracking.",
      difficulty: "beginner",
      content: `# URL Shortener

## Features
- URL shortening
- Redirect to original URL
- Click tracking
- Custom short codes

## Key Concepts
- Flask routing
- Database operations
- URL validation
- Base62 encoding

## Steps
1. Set up Flask app
2. Create URL model
3. Implement shortening logic
4. Add redirect handler
5. Track click statistics`,
    },
  ],
  tailwind: [
    {
      title: "Portfolio Website",
      slug: "portfolio",
      description: "Responsive portfolio site with dark mode.",
      difficulty: "beginner",
      content: `# Portfolio Website

## Sections
- Hero with animated text
- About me
- Skills grid
- Project showcase
- Contact form
- Footer

## Key Concepts
- Responsive design
- Dark mode
- CSS Grid & Flexbox
- Animations & transitions
- Mobile-first approach

## Steps
1. Create project with Vite + React
2. Set up Tailwind CSS
3. Build responsive layout
4. Add dark mode toggle
5. Implement animations`,
    },
  ],
  mongodb: [
    {
      title: "Blog Database Design",
      slug: "blog-database",
      description: "Design a MongoDB schema for a blog with comments and likes.",
      difficulty: "beginner",
      content: `# Blog Database Design

## Collections
- users
- posts
- comments
- likes

## Schema Design
\`\`\`javascript
// Post schema with references
const postSchema = new Schema({
  title: String,
  content: String,
  author: { type: Schema.Types.ObjectId, ref: "User" },
  comments: [{ 
    user: { type: Schema.Types.ObjectId, ref: "User" },
    text: String,
    createdAt: Date
  }],
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});
\`\`\`

## Key Queries
- Find posts by author
- Get post with populated comments
- Filter by tags
- Paginate results

## Steps
1. Design document schemas
2. Create indexes for common queries
3. Implement CRUD operations
4. Add aggregation pipeline for analytics
5. Test with sample data`,
    },
  ],
  postgresql: [
    {
      title: "E-commerce Database",
      slug: "ecommerce-db",
      description: "Design a relational database for an e-commerce platform.",
      difficulty: "intermediate",
      content: `# E-commerce Database

## Tables
- users, products, categories
- orders, order_items
- reviews, addresses

## Key Concepts
- Foreign keys
- Indexes for performance
- JSONB for flexible attributes
- Transactions for orders

## Steps
1. Design ER diagram
2. Create tables with constraints
3. Add indexes
4. Write common queries
5. Create views for reporting`,
    },
  ],
  mysql: [
    {
      title: "Inventory Management",
      slug: "inventory-management",
      description: "Track products, stock levels, and orders.",
      difficulty: "intermediate",
      content: `# Inventory Management

## Tables
- products (id, name, sku, price, stock)
- categories (id, name)
- orders (id, user_id, total, status)
- order_items (id, order_id, product_id, quantity)

## Key Queries
- Low stock alerts
- Sales by category
- Monthly revenue
- Product search

## Steps
1. Create database schema
2. Add sample data
3. Write report queries
4. Create stored procedures
5. Add triggers for stock updates`,
    },
  ],
  redis: [
    {
      title: "Real-time Leaderboard",
      slug: "leaderboard",
      description: "Game leaderboard using Redis sorted sets.",
      difficulty: "beginner",
      content: `# Real-time Leaderboard

## Features
- Submit scores
- View top 10
- Player rank lookup
- Score history

## Key Concepts
- Sorted sets (ZADD, ZRANGE)
- Atomic operations
- TTL for temporary data

## Steps
1. Set up Redis connection
2. Implement score submission
3. Create rank查询
4. Add API endpoints
5. Build frontend display`,
    },
  ],
  docker: [
    {
      title: "Multi-Service App",
      slug: "multi-service",
      description: "Deploy a Node.js + MongoDB app with Docker Compose.",
      difficulty: "intermediate",
      content: `# Multi-Service App

## Services
- Node.js API
- MongoDB database
- Nginx reverse proxy

## Key Concepts
- Docker Compose
- Service networking
- Volume persistence
- Environment variables
- Health checks

## Steps
1. Create Dockerfile for API
2. Create docker-compose.yml
3. Configure networking
4. Add volume mounts
5. Test the full stack`,
    },
  ],
  git: [
    {
      title: "Open Source Contribution",
      slug: "open-source",
      description: "Learn to contribute to open source projects.",
      difficulty: "beginner",
      content: `# Open Source Contribution

## Workflow
1. Fork the repository
2. Clone your fork
3. Create a branch
4. Make changes
5. Commit with clear message
6. Push and create PR

## Best Practices
- Read CONTRIBUTING.md
- Follow code style
- Write clear commit messages
- Keep PRs small and focused
- Respond to review feedback

## Finding Issues
- Look for "good first issue" labels
- Check GitHub Discussions
- Join community Discord/Slack`,
    },
  ],
};

const libraries: Record<string, LibraryEntry[]> = {
  react: [
    {
      name: "Zustand",
      slug: "zustand",
      description: "Lightweight state management (1KB). The simplest alternative to Redux with zero boilerplate.",
      category: "State Management",
      order: 0,
      website: "https://zustand-demo.pmnd.rs",
      content: `# Zustand

## What is Zustand?
Zustand is a small, fast, and scalable state management solution for React. It uses hooks and has a minimal API — no providers, no boilerplate, no context.

## Why Use Zustand?

### The Problem It Solves
React's built-in state (\`useState\`, \`useContext\`) works for simple cases, but as your app grows:
- **Prop drilling** — passing state through 5+ component layers
- **Re-render hell** — context updates re-render ALL consumers
- **Boilerplate** — Redux requires actions, reducers, slices, providers

Zustand gives you global state with none of this complexity.

### When to Use
- Small to medium apps that need global state
- When Redux feels like overkill
- When you want zero boilerplate
- When you need state outside of React components

## Installation
\`\`\`bash
npm install zustand
\`\`\`

## Basic Usage

\`\`\`tsx
import { create } from 'zustand';

// 1. Create a store
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

// 2. Use it in components
function Counter() {
  const { count, increment, decrement, reset } = useStore();
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
\`\`\`

## How It Works

### Selectors (Prevent Unnecessary Re-renders)
\`\`\`tsx
// Bad — re-renders on ANY state change
const store = useStore();

// Good — only re-renders when count changes
const count = useStore((state) => state.count);
const increment = useStore((state) => state.increment);
\`\`\`

### Async Actions
\`\`\`tsx
const useStore = create((set) => ({
  users: [],
  fetchUsers: async () => {
    const res = await fetch('/api/users');
    const users = await res.json();
    set({ users });
  },
}));
\`\`\`

### Persist State
\`\`\`tsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((s) => ({ count: s.count + 1 })),
    }),
    { name: 'my-store' } // localStorage key
  )
);
\`\`\`

## Zustand vs Redux vs Jotai

| Feature | Zustand | Redux Toolkit | Jotai |
|---------|---------|---------------|-------|
| Bundle Size | 1KB | 11KB | 3KB |
| Boilerplate | Minimal | Medium | Minimal |
| Learning Curve | Easy | Medium | Easy |
| Best For | Simple global state | Complex large apps | Derived/atomic state |
| DevTools | Yes (middleware) | Yes (built-in) | Yes (devtools) |`,
    },
    {
      name: "Redux Toolkit",
      slug: "redux-toolkit",
      description: "The official, batteries-included Redux library for complex state management in large apps.",
      category: "State Management",
      order: 1,
      website: "https://redux-toolkit.js.org",
      content: `# Redux Toolkit

## What is Redux Toolkit?
Redux Toolkit (RTK) is the official, recommended way to write Redux logic. It simplifies store setup, reduces boilerplate, and includes best practices by default.

## Why Use Redux Toolkit?

### The Problem It Solves
Vanilla Redux requires:
- Action creators, action types, reducers, middleware
- Immutable state updates by hand
- Lots of files and boilerplate

RTK gives you \`configureStore\`, \`createSlice\`, and \`createAsyncThunk\` — everything you need in one package.

### When to Use
- Large apps with complex state logic
- When you need time-travel debugging
- When multiple features share state
- When you need middleware (logging, analytics)
- Team projects where consistency matters

## Installation
\`\`\`bash
npm install @reduxjs/toolkit react-redux
\`\`\`

## Basic Usage

\`\`\`tsx
import { createSlice, configureStore } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

// 1. Create a slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    incrementByAmount: (state, action) => { state.value += action.payload; },
  },
});

// 2. Configure store
const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

// 3. Use in components
function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+</button>
      <button onClick={() => dispatch(counterSlice.actions.incrementByAmount(5))}>+5</button>
    </div>
  );
}

// 4. Wrap app in Provider
function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}
\`\`\`

## Async Thunks
\`\`\`tsx
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch users from API
export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const res = await fetch('/api/users');
  return res.json();
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { data: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});
\`\`\`

## RTK Query (Data Fetching)
\`\`\`tsx
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query({ query: () => '/users' }),
    addUser: builder.mutation({
      query: (newUser) => ({ url: '/users', method: 'POST', body: newUser }),
    }),
  }),
});

export const { useGetUsersQuery, useAddUserMutation } = api;
\`\`\``,
    },
    {
      name: "Jotai",
      slug: "jotai",
      description: "Primitive and flexible state management using atoms. Minimal and derived state is easy.",
      category: "State Management",
      order: 2,
      website: "https://jotai.org",
      content: `# Jotai

## What is Jotai?
Jotai is a state management library based on atoms. It's primitive (bottom-up approach) — you start with small pieces of state and compose them into complex ones.

## Why Use Jotai?

### The Problem It Solves
- **Zustand/Redux** use a single store (top-down) — can be hard to split
- **Context** causes unnecessary re-renders
- **Derived state** is awkward with useState

Jotai lets you define atoms (tiny state units) and compose them. Derived atoms automatically update when their dependencies change.

### When to Use
- Apps with lots of independent state pieces
- When you need derived/computed state
- When you want minimal boilerplate
- When Zustand's single store doesn't fit

## Installation
\`\`\`bash
npm install jotai
\`\`\`

## Basic Usage

\`\`\`tsx
import { atom, useAtom } from 'jotai';

// 1. Create atoms
const countAtom = atom(0);
const doubledAtom = atom((get) => get(countAtom) * 2);

// 2. Use in components
function Counter() {
  const [count, setCount] = useAtom(countAtom);
  const [doubled] = useAtom(doubledAtom);

  return (
    <div>
      <p>Count: {count}, Doubled: {doubled}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
    </div>
  );
}
\`\`\`

## How Atoms Work

### Writeable Atoms
\`\`\`tsx
const textAtom = atom('hello');
const uppercaseAtom = atom(
  (get) => get(textAtom).toUpperCase(),
  (get, set, newValue) => set(textAtom, newValue.toLowerCase())
);
\`\`\`

### Async Atoms
\`\`\`tsx
const userDataAtom = atom(async (get) => {
  const userId = get(currentUserIdAtom);
  const res = await fetch(\`/api/users/\${userId}\`);
  return res.json();
});
\`\`\`

### Atom Family (Dynamic Atoms)
\`\`\`tsx
import { atomFamily } from 'jotai/utils';

const todoAtomFamily = atomFamily((id) =>
  atom({ id, text: '', completed: false })
);

// Usage: todoAtomFamily(1), todoAtomFamily(2), etc.
\`\`\`

## Jotai vs Zustand

| Feature | Jotai | Zustand |
|---------|-------|---------|
| Approach | Bottom-up (atoms) | Top-down (store) |
| Derived State | Automatic | Manual |
| Best For | Independent state pieces | Global app state |
| Boilerplate | Minimal | Minimal |
| Bundle | 3KB | 1KB |`,
    },
    {
      name: "TanStack Query",
      slug: "tanstack-query",
      description: "The industry standard for server state management with automatic caching and background refetching.",
      category: "Data Fetching",
      order: 3,
      website: "https://tanstack.com/query",
      content: `# TanStack Query

## What is TanStack Query?
TanStack Query (formerly React Query) is a powerful data-fetching and caching library. It manages server state — data that lives on your server and needs to be fetched, cached, and synchronized.

## Why Use TanStack Query?

### The Problem It Solves
Without TanStack Query, you write:
- \`useState\` + \`useEffect\` for every fetch
- Manual loading/error states
- Manual cache invalidation
- Manual refetching on focus/reconnect
- Race conditions from uncancelled requests

TanStack Query handles ALL of this automatically.

### When to Use
- Any time you fetch data from an API
- When you need caching
- When you need background refetching
- When you need pagination/infinite scroll
- When you need optimistic updates

## Installation
\`\`\`bash
npm install @tanstack/react-query
\`\`\`

## Setup

\`\`\`tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MyApp />
    </QueryClientProvider>
  );
}
\`\`\`

## Basic Usage

\`\`\`tsx
import { useQuery } from '@tanstack/react-query';

function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(r => r.json()),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

## Mutations

\`\`\`tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

function AddUser() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newUser) => fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(newUser),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  return (
    <button
      onClick={() => mutation.mutate({ name: 'Alice' })}
      disabled={mutation.isPending}
    >
      {mutation.isPending ? 'Adding...' : 'Add User'}
    </button>
  );
}
\`\`\`

## Key Features

### Automatic Caching
\`\`\`tsx
useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 30 * 60 * 1000, // 30 minutes
});
\`\`\`

### Background Refetching
\`\`\`tsx
useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  refetchOnWindowFocus: true,  // refetch when tab focused
  refetchOnReconnect: true,    // refetch when back online
  refetchInterval: 30000,      // poll every 30s
});
\`\`\`

### Pagination
\`\`\`tsx
function Users({ page }) {
  const { data } = useQuery({
    queryKey: ['users', page],
    queryFn: () => fetchUsers(page),
    keepPreviousData: true,
  });
}
\`\`\``,
    },
    {
      name: "SWR",
      slug: "swr",
      description: "Lightweight data fetching by Vercel. Simpler than React Query for basic caching needs.",
      category: "Data Fetching",
      order: 4,
      website: "https://swr.vercel.app",
      content: `# SWR

## What is SWR?
SWR is a React Hooks library for data fetching created by Vercel (creators of Next.js). The name "SWR" stands for stale-while-revalidate — a cache invalidation strategy.

## Why Use SWR?

### The Problem It Solves
- Simple data fetching with \`useEffect\` requires manual state management
- No built-in caching
- No deduplication of requests

SWR gives you caching, revalidation, and focus-tracking out of the box with a simpler API than TanStack Query.

### When to Use
- Simple data fetching needs
- When you want minimal API
- When TanStack Query feels like overkill
- Next.js projects (natural fit)

## Installation
\`\`\`bash
npm install swr
\`\`\`

## Basic Usage

\`\`\`tsx
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

function Users() {
  const { data, error, isLoading } = useSWR('/api/users', fetcher);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

## Key Features

### Global Fetcher
\`\`\`tsx
// Set once in _app.tsx
import { SWRConfig } from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

function App() {
  return (
    <SWRConfig value={{ fetcher }}>
      <MyApp />
    </SWRConfig>
  );
}

// Now use without fetcher
function Users() {
  const { data } = useSWR('/api/users');
  // ...
}
\`\`\`

### Mutations
\`\`\`tsx
import useSWR, { useSWRConfig } from 'swr';

function AddUser() {
  const { mutate } = useSWRConfig();

  const addUser = async () => {
    await fetch('/api/users', { method: 'POST', body: JSON.stringify({ name: 'Alice' }) });
    mutate('/api/users'); // refetch
  };

  return <button onClick={addUser}>Add</button>;
}
\`\`\`

## SWR vs TanStack Query

| Feature | SWR | TanStack Query |
|---------|-----|----------------|
| API | Simple | Feature-rich |
| Bundle | 4KB | 13KB |
| Cache | Basic | Advanced |
| DevTools | No | Yes |
| Best For | Simple fetching | Complex data needs |`,
    },
    {
      name: "Axios",
      slug: "axios",
      description: "Promise-based HTTP client with interceptors, automatic transforms, and better API than fetch.",
      category: "Data Fetching",
      order: 5,
      website: "https://axios-http.com",
      content: `# Axios

## What is Axios?
Axios is a promise-based HTTP client for the browser and Node.js. It provides a cleaner API than the built-in \`fetch\` and includes features like interceptors, automatic JSON parsing, and request cancellation.

## Why Use Axios?

### The Problem It Solves
The native \`fetch\` API has issues:
- No automatic JSON parsing (need \`.json()\` step)
- No request/response interceptors
- Error handling is inconsistent (404 doesn't reject)
- No timeout by default
- No progress tracking

Axios fixes all of these.

### When to Use
- When you make lots of API calls
- When you need interceptors (auth tokens, logging)
- When you need request cancellation
- When you need upload progress tracking
- When you want cleaner error handling

## Installation
\`\`\`bash
npm install axios
\`\`\`

## Basic Usage

\`\`\`tsx
import axios from 'axios';

// GET
const { data } = await axios.get('/api/users');

// POST
const { data } = await axios.post('/api/users', { name: 'Alice' });

// PUT
await axios.put('/api/users/1', { name: 'Bob' });

// DELETE
await axios.delete('/api/users/1');
\`\`\`

## Key Features

### Interceptors
\`\`\`tsx
const api = axios.create({ baseURL: 'https://api.example.com' });

// Request interceptor — add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// Response interceptor — handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
\`\`\`

### Request Cancellation
\`\`\`tsx
const controller = new AbortController();

axios.get('/api/users', { signal: controller.signal });
controller.abort(); // cancel the request
\`\`\`

### Timeouts
\`\`\`tsx
axios.get('/api/users', { timeout: 5000 }); // 5s timeout
\`\`\`

### Error Handling
\`\`\`tsx
try {
  const { data } = await axios.get('/api/users');
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.log(error.response?.data);
    console.log(error.response?.status);
  }
}
\`\`\``,
    },
    {
      name: "React Router",
      slug: "react-router",
      description: "The standard routing library for React SPAs with client-side navigation and nested routes.",
      category: "Routing",
      order: 6,
      website: "https://reactrouter.com",
      content: `# React Router

## What is React Router?
React Router is the standard routing library for React. It enables client-side navigation — navigating between pages without full page reloads.

## Why Use React Router?

### The Problem It Solves
React is a single-page application (SPA) framework. Without a router:
- Every URL change reloads the page
- No browser back/forward support
- No deep linking
- No nested layouts

React Router gives you URL-based navigation in an SPA.

### When to Use
- Any React SPA that needs multiple pages
- When you need URL parameters
- When you need nested layouts
- When you need route guards/protected routes

## Installation
\`\`\`bash
npm install react-router-dom
\`\`\`

## Basic Usage

\`\`\`tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

## Key Features

### URL Parameters
\`\`\`tsx
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id } = useParams();
  return <h1>User {id}</h1>;
}
\`\`\`

### Nested Routes
\`\`\`tsx
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="settings" element={<Settings />} />
    <Route path="profile" element={<Profile />} />
  </Route>
</Routes>

// Dashboard uses <Outlet /> for nested content
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  );
}
\`\`\`

### Protected Routes
\`\`\`tsx
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAuth }) {
  return isAuth ? <Outlet /> : <Navigate to="/login" />;
}
\`\`\`

### Navigation
\`\`\`tsx
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    await login();
    navigate('/dashboard');
  };

  return <button onClick={handleLogin}>Login</button>;
}
\`\`\``,
    },
    {
      name: "React Hook Form",
      slug: "react-hook-form",
      description: "Performant form library with minimal re-renders and built-in validation support.",
      category: "Forms",
      order: 7,
      website: "https://react-hook-form.com",
      content: `# React Hook Form

## What is React Hook Form?
React Hook Form is a performant form library that uses React hooks to manage form state, validation, and errors with minimal re-renders.

## Why Use React Hook Form?

### The Problem It Solves
Traditional form handling in React:
- Every keystroke re-renders the component
- Complex state management for each field
- Validation logic scattered everywhere
- Lots of boilerplate code

React Hook Form uses uncontrolled components and refs to minimize re-renders.

### When to Use
- Any form with more than 2 fields
- When you need form validation
- When performance matters
- When you want less boilerplate

## Installation
\`\`\`bash
npm install react-hook-form
\`\`\`

## Basic Usage

\`\`\`tsx
import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  password: string;
};

function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: 'Name is required' })} placeholder="Name" />
      {errors.name && <span>{errors.name.message}</span>}

      <input
        {...register('email', {
          required: 'Email is required',
          pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
        })}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email.message}</span>}

      <input
        {...register('password', { minLength: { value: 8, message: 'Min 8 chars' } })}
        type="password"
      />
      {errors.password && <span>{errors.password.message}</span>}

      <button type="submit">Sign Up</button>
    </form>
  );
}
\`\`\`

## Key Features

### Validation Schemas (with Zod)
\`\`\`tsx
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  age: z.number().min(18, 'Must be 18+'),
});

type FormData = z.infer<typeof schema>;

function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}
      <button type="submit">Submit</button>
    </form>
  );
}
\`\`\`

### Watch & Control
\`\`\`tsx
const { watch, control } = useForm();
const watchedValue = watch('fieldName');
\`\`\``,
    },
    {
      name: "Zod",
      slug: "zod",
      description: "TypeScript-first schema validation. Type-safe validation that works great with React Hook Form.",
      category: "Forms",
      order: 8,
      website: "https://zod.dev",
      content: `# Zod

## What is Zod?
Zod is a TypeScript-first schema validation library. You define a schema, and Zod validates data at runtime while giving you full type inference.

## Why Use Zod?

### The Problem It Solves
- Manual validation with if/else is tedious and error-prone
- TypeScript types and validation logic are separate
- No single source of truth for data shapes

Zod lets you define a schema once and get both validation AND TypeScript types from it.

### When to Use
- Form validation (with React Hook Form)
- API response validation
- Environment variable validation
- Any time you need to validate data shapes

## Installation
\`\`\`bash
npm install zod
\`\`\`

## Basic Usage

\`\`\`tsx
import { z } from 'zod';

// Define schema
const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().min(18),
  role: z.enum(['admin', 'user']),
});

// Validate data
const result = UserSchema.safeParse(data);
if (result.success) {
  console.log(result.data); // typed as User
} else {
  console.log(result.error);
}

// Get TypeScript type
type User = z.infer<typeof UserSchema>;
// { name: string; email: string; age: number; role: 'admin' | 'user' }
\`\`\`

## Common Schemas

\`\`\`tsx
const schema = z.object({
  // Strings
  name: z.string().min(1).max(100),
  email: z.string().email(),

  // Numbers
  age: z.number().int().positive().min(18),

  // Booleans
  isActive: z.boolean(),

  // Arrays
  tags: z.array(z.string()),

  // Optional
  nickname: z.string().optional(),

  // Nullable
  phone: z.string().nullable(),

  // Enums
  role: z.enum(['admin', 'user', 'guest']),

  // Union
  id: z.union([z.string(), z.number()]),

  // Transform
  date: z.string().transform((s) => new Date(s)),
});
\`\`\`

## With React Hook Form

\`\`\`tsx
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters'),
});

type FormData = z.infer<typeof schema>;

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
      <input type="password" {...register('password')} />
      {errors.password && <span>{errors.password.message}</span>}
      <button type="submit">Login</button>
    </form>
  );
}
\`\`\``,
    },
    {
      name: "shadcn/ui",
      slug: "shadcn-ui",
      description: "Re-copyable components built with Radix UI + Tailwind CSS. Copy-paste, fully customizable.",
      category: "UI Components",
      order: 9,
      website: "https://ui.shadcn.com",
      content: `# shadcn/ui

## What is shadcn/ui?
shadcn/ui is not a component library — it's a collection of re-copyable components built with Radix UI primitives and Tailwind CSS. You copy the components into your project and own them.

## Why Use shadcn/ui?

### The Problem It Solves
- Existing UI libraries (MUI, AntD) have heavy bundle sizes
- Hard to customize pre-built components
- Lock-in to library's design decisions

shadcn/ui gives you accessible, customizable components that you own and can modify freely.

### When to Use
- You want full control over component code
- You're using Tailwind CSS
- You need accessible components
- You want a consistent design system without a heavy library

## Installation
\`\`\`bash
npx shadcn@latest init
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
\`\`\`

## Usage

\`\`\`tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

function App() {
  return (
    <div>
      <Button variant="default">Default</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="lg">Large</Button>

      <Dialog>
        <DialogTrigger asChild>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent>
          <p>Dialog content here</p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
\`\`\`

## Key Features
- **Accessible** — built on Radix UI (WAI-ARIA compliant)
- **Customizable** — modify components directly
- **Tailwind** — consistent styling
- **TypeScript** — full type safety
- **Own it** — components live in your project`,
    },
    {
      name: "Radix UI",
      slug: "radix-ui",
      description: "Unstyled, accessible UI primitives. Build your own design system with WAI-ARIA compliance.",
      category: "UI Components",
      order: 10,
      website: "https://www.radix-ui.com",
      content: `# Radix UI

## What is Radix UI?
Radix UI provides unstyled, accessible UI primitives (Dialog, Dropdown, Tabs, etc.) that you style yourself. It handles all the accessibility (WAI-ARIA) and behavior, you handle the look.

## Why Use Radix UI?

### The Problem It Solves
- Building accessible components from scratch is hard
- Screen readers, keyboard navigation, focus management
- ARIA attributes are complex

Radix handles all accessibility so you just style.

### When to Use
- When building a custom design system
- When accessibility is important
- When you don't want a full UI library
- When you need headless UI primitives

## Installation
\`\`\`bash
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs
\`\`\`

## Usage

\`\`\`tsx
import * as Dialog from '@radix-ui/react-dialog';

function Modal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button>Open Modal</button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg">
          <Dialog.Title>Are you sure?</Dialog.Title>
          <Dialog.Description>This action cannot be undone.</Dialog.Description>
          <Dialog.Close asChild>
            <button>Close</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
\`\`\`

## Available Components
- Dialog (Modal)
- Dropdown Menu
- Tabs
- Accordion
- Popover
- Tooltip
- Select
- Toggle
- Checkbox
- Radio Group
- Slider
- Switch
- Navigation Menu
- Context Menu
- Menubar`,
    },
    {
      name: "Ant Design",
      slug: "ant-design",
      description: "Enterprise UI library with 60+ components. Great for admin dashboards and business applications.",
      category: "UI Components",
      order: 11,
      website: "https://ant.design",
      content: `# Ant Design

## What is Ant Design?
Ant Design (AntD) is an enterprise-level UI library with 60+ components. It follows the Ant Design specification and provides a complete design system.

## Why Use Ant Design?

### The Problem It Solves
- Building admin dashboards requires many components (tables, forms, modals)
- Need consistent, professional-looking UI
- Need enterprise features (pagination, sorting, filtering)

AntD provides all of these out of the box.

### When to Use
- Admin dashboards
- Enterprise applications
- Data-heavy interfaces
- When you need lots of pre-built components

## Installation
\`\`\`bash
npm install antd
\`\`\`

## Usage

\`\`\`tsx
import { Button, Space, Modal, Table, Form, Input } from 'antd';

function Dashboard() {
  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Age', dataIndex: 'age', key: 'age' },
  ];

  const data = [
    { key: '1', name: 'Alice', age: 25 },
    { key: '2', name: 'Bob', age: 30 },
  ];

  return (
    <Space>
      <Button type="primary">Primary</Button>
      <Button>Danger</Button>
      <Table columns={columns} dataSource={data} />
    </Space>
  );
}
\`\`\`

## Key Components
- **Layout** — Sider, Header, Content
- **Table** — Sorting, filtering, pagination
- **Form** — Validation, layout
- **Modal** — Dialogs
- **Message** — Feedback
- **DatePicker** — Date selection
- **Upload** — File uploads
- **Charts** — Data visualization`,
    },
    {
      name: "MUI (Material UI)",
      slug: "mui",
      description: "Google's Material Design components for React. Beautiful, well-documented, large community.",
      category: "UI Components",
      order: 12,
      website: "https://mui.com",
      content: `# MUI (Material UI)

## What is MUI?
MUI (formerly Material-UI) is a React component library that implements Google's Material Design. It provides a comprehensive set of UI tools and components.

## Why Use MUI?

### The Problem It Solves
- Need beautiful, consistent UI quickly
- Want Material Design without implementing it yourself
- Need comprehensive documentation and community support

### When to Use
- When you like Material Design
- When you need extensive documentation
- When you want a large ecosystem of templates/tools
- Enterprise applications

## Installation
\`\`\`bash
npm install @mui/material @emotion/react @emotion/styled
\`\`\`

## Usage

\`\`\`tsx
import { Button, TextField, Card, CardContent, Typography, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: { main: '#6366f1' },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Card>
        <CardContent>
          <Typography variant="h5">Login</Typography>
          <TextField label="Email" fullWidth margin="normal" />
          <TextField label="Password" type="password" fullWidth margin="normal" />
          <Button variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
}
\`\`\`

## MUI vs Ant Design vs shadcn/ui

| Feature | MUI | Ant Design | shadcn/ui |
|---------|-----|------------|-----------|
| Style | Material Design | Ant Design | Customizable |
| Bundle | Large | Large | Small |
| Customization | Medium | Medium | Full |
| Learning Curve | Medium | Medium | Easy |`,
    },
    {
      name: "Framer Motion",
      slug: "framer-motion",
      description: "Production-ready animation library with simple API, smooth animations, and gesture support.",
      category: "Animation",
      order: 13,
      website: "https://www.framer.com/motion",
      content: `# Framer Motion

## What is Framer Motion?
Framer Motion is a production-ready animation library for React. It provides a simple declarative API for animations, gestures, and layout transitions.

## Why Use Framer Motion?

### The Problem It Solves
- CSS animations are limited and hard to orchestrate
- JavaScript animations are verbose
- No built-in gesture support
- Layout animations are complex

Framer Motion makes all of this simple with a declarative API.

### When to Use
- Page transitions
- Card/item animations
- Gesture interactions (drag, hover, tap)
- Layout animations
- List animations (add/remove/reorder)

## Installation
\`\`\`bash
npm install framer-motion
\`\`\`

## Basic Usage

\`\`\`tsx
import { motion, AnimatePresence } from 'framer-motion';

function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <h3>Animated Card</h3>
    </motion.div>
  );
}
\`\`\`

## Key Features

### Gesture Animations
\`\`\`tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click Me
</motion.button>
\`\`\`

### Drag
\`\`\`tsx
<motion.div drag dragConstraints={{ left: -100, right: 100 }}>
  Drag me
</motion.div>
\`\`\`

### List Animations
\`\`\`tsx
<AnimatePresence>
  {items.map((item) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
    >
      {item.text}
    </motion.div>
  ))}
</AnimatePresence>
\`\`\`

### Stagger Children
\`\`\`tsx
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    visible: { transition: { staggerChildren: 0.1 } },
  }}
>
  {items.map((item) => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    />
  ))}
</motion.div>
\`\`\``,
    },
    {
      name: "React Spring",
      slug: "react-spring",
      description: "Spring-physics based animation library. Animations feel more natural than CSS transitions.",
      category: "Animation",
      order: 14,
      website: "https://www.react-spring.dev",
      content: `# React Spring

## What is React Spring?
React Spring is a spring-physics based animation library. Unlike CSS transitions (linear/timed), spring animations feel natural and organic.

## Why Use React Spring?

### The Problem It Solves
- CSS transitions feel robotic and linear
- You need to manually calculate easing curves
- Complex animations require lots of code

Spring physics means animations naturally accelerate and decelerate like real objects.

### When to Use
- When you want natural-feeling animations
- When CSS transitions feel too rigid
- When animating multiple properties together

## Installation
\`\`\`bash
npm install @react-spring/web
\`\`\`

## Usage

\`\`\`tsx
import { useSpring, animated } from '@react-spring/web';

function AnimatedBox() {
  const styles = useSpring({
    from: { opacity: 0, y: 100 },
    to: { opacity: 1, y: 0 },
  });

  return <animated.div style={styles}>Hello World</animated.div>;
}
\`\`\`

## Key Features

### Interpolation
\`\`\`tsx
const { progress } = useSpring({
  from: { progress: 0 },
  to: { progress: 1 },
});

return <animated.div style={{ opacity: progress }}>Loading...</animated.div>;
\`\`\`

### Gesture Animations
\`\`\`tsx
import { useSpring, animated } from '@react-spring/web';

function Draggable() {
  const [{ x, y }, api] = useSpring(() => ({ x: 0, y: 0 }));

  return (
    <animated.div
      style={{ x, y }}
      onPointerDown={(e) => { /* start drag */ }}
    />
  );
}
\`\`\``,
    },
    {
      name: "Lucide React",
      slug: "lucide-react",
      description: "Beautiful, consistent icon library with 1500+ icons. Tree-shakeable and lightweight.",
      category: "Icons",
      order: 15,
      website: "https://lucide.dev",
      content: `# Lucide React

## What is Lucide React?
Lucide React is a beautiful, consistent icon library with 1500+ icons. It's tree-shakeable (only imports icons you use) and follows a consistent design language.

## Why Use Lucide React?

### The Problem It Solves
- Inconsistent icon styles across different packs
- Large bundle sizes when importing all icons
- No consistent stroke width or design language

Lucide provides consistent, lightweight icons.

### When to Use
- When you need a consistent icon set
- When bundle size matters (tree-shakeable)
- When you want clean, minimal icons

## Installation
\`\`\`bash
npm install lucide-react
\`\`\`

## Usage

\`\`\`tsx
import { Home, Settings, User, Search, Mail, ChevronRight } from 'lucide-react';

function Navigation() {
  return (
    <nav className="flex gap-4">
      <Home className="w-5 h-5" />
      <Search className="w-5 h-5" />
      <User className="w-5 h-5" />
      <Settings className="w-5 h-5" />
      <Mail className="w-5 h-5" />
    </nav>
  );
}
\`\`\`

## Customization
\`\`\`tsx
// Size
<Home className="w-4 h-4" /> // small
<Home className="w-6 h-6" /> // default
<Home className="w-8 h-8" /> // large

// Color
<Home className="text-zinc-400" />
<Home className="text-indigo-500" />

// Stroke width
<Home strokeWidth={1} /> // thin
<Home strokeWidth={2} /> // default
<Home strokeWidth={3} /> // thick
\`\`\``,
    },
    {
      name: "React Icons",
      slug: "react-icons",
      description: "Icon library with icons from 40+ icon packs including Font Awesome, Material, and Feather.",
      category: "Icons",
      order: 16,
      website: "https://react-icons.github.io/react-icons",
      content: `# React Icons

## What is React Icons?
React Icons is a comprehensive icon library that aggregates icons from 40+ icon packs (Font Awesome, Material Design, Feather, etc.) into a single package.

## Why Use React Icons?

### The Problem It Solves
- Different projects use different icon packs
- Switching icon packs requires changing all imports
- Need icons from multiple packs in one project

React Icons gives you access to all packs in one package.

### When to Use
- When you need icons from multiple packs
- When migrating between icon packs
- When you want maximum icon variety

## Installation
\`\`\`bash
npm install react-icons
\`\`\`

## Usage

\`\`\`tsx
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';
import { HiOutlineMail } from 'react-icons/hi';
import { BsGithub } from 'react-icons/bs';

function TechStack() {
  return (
    <div className="flex gap-4">
      <FaReact className="text-cyan-400 w-6 h-6" />
      <FaNodeJs className="text-green-500 w-6 h-6" />
      <FaPython className="text-yellow-500 w-6 h-6" />
      <SiTypescript className="text-blue-500 w-6 h-6" />
      <SiTailwindcss className="text-cyan-400 w-6 h-6" />
      <HiOutlineMail className="w-6 h-6" />
      <BsGithub className="w-6 h-6" />
    </div>
  );
}
\`\`\`

## Icon Packs
- **fa** — Font Awesome
- **si** — Simple Icons
- **hi** — Heroicons
- **bi** — Bootstrap Icons
- **gi** — Game Icons
- **ti** — Typicons
- **fi** — Feather Icons (via react-icons)`,
    },
    {
      name: "date-fns",
      slug: "date-fns",
      description: "Modern date utility library. Tree-shakeable, immutable, with 200+ functions.",
      category: "Utilities",
      order: 17,
      website: "https://date-fns.org",
      content: `# date-fns

## What is date-fns?
date-fns is a modern JavaScript date utility library. It provides 200+ functions for manipulating, formatting, and parsing dates.

## Why Use date-fns?

### The Problem It Solves
- \`new Date()\` and native Date methods are inconsistent
- Moment.js is heavy and mutable
- date-fns is tree-shakeable (import only what you use)

### When to Use
- Date formatting
- Date comparison
- Date arithmetic
- Relative time ("3 hours ago")

## Installation
\`\`\`bash
npm install date-fns
\`\`\`

## Usage

\`\`\`tsx
import { format, formatDistanceToNow, isAfter, subDays, addMonths } from 'date-fns';

function Dates() {
  const now = new Date();

  return (
    <div>
      <p>Formatted: {format(now, 'MMM dd, yyyy')}</p>
      <p>Time: {format(now, 'HH:mm:ss')}</p>
      <p>Relative: {formatDistanceToNow(subDays(now, 3))} ago</p>
      <p>Is future: {isAfter(subDays(now, 1), now) ? 'Yes' : 'No'}</p>
    </div>
  );
}
\`\`\`

## Common Functions
\`\`\`tsx
format(new Date(), 'yyyy-MM-dd');          // "2024-01-15"
format(new Date(), 'MMM dd, yyyy');        // "Jan 15, 2024"
format(new Date(), 'HH:mm:ss');            // "14:30:00"
formatDistanceToNow(subDays(new Date(), 1)); // "1 day ago"
addMonths(new Date(), 2);                   // Date + 2 months
subDays(new Date(), 7);                     // Date - 7 days
isAfter(date1, date2);                      // date1 > date2
isBefore(date1, date2);                     // date1 < date2
differenceInDays(date1, date2);             // days between
isToday(new Date());                        // is today?
\`\`\``,
    },
    {
      name: "Lodash",
      slug: "lodash",
      description: "Utility library for arrays, objects, strings, and functions. 300+ helper functions.",
      category: "Utilities",
      order: 18,
      website: "https://lodash.com",
      content: `# Lodash

## What is Lodash?
Lodash is a utility library providing 300+ functions for common programming tasks — arrays, objects, strings, functions, and more.

## Why Use Lodash?

### The Problem It Solves
- Many common operations require verbose code
- Edge cases are easy to miss (null checks, deep cloning)
- Inconsistent behavior across environments

Lodash provides battle-tested, consistent utilities.

### When to Use
- Deep cloning objects
- Debouncing/throttling functions
- Getting/setting nested properties safely
- Grouping, chunking, flattening arrays

## Installation
\`\`\`bash
npm install lodash
\`\`\`

## Usage

\`\`\`tsx
import _ from 'lodash';

const arr = [1, 2, 3, 4, 5];
_.chunk(arr, 2);           // [[1,2], [3,4], [5]]
_.cloneDeep(obj);          // deep clone
_.get(obj, 'a.b.c');       // safe nested access
_.groupBy(arr, 'type');    // group by property
_.debounce(fn, 300);       // debounce
_.throttle(fn, 300);       // throttle
_.uniq(arr);                // remove duplicates
_.intersection(a, b);      // common elements
_.difference(a, b);        // elements in a not in b
_.merge(obj1, obj2);       // deep merge
_.pick(obj, ['a', 'b']);   // pick properties
_.omit(obj, ['a']);         // omit properties
\`\`\`

## Tree-Shaking
Import specific functions to reduce bundle size:
\`\`\`tsx
import debounce from 'lodash/debounce';
import cloneDeep from 'lodash/cloneDeep';
\`\`\``,
    },
    {
      name: "TanStack Table",
      slug: "tanstack-table",
      description: "Headless table library for building data grids. Full control over markup and styling.",
      category: "Tables",
      order: 19,
      website: "https://tanstack.com/table",
      content: `# TanStack Table

## What is TanStack Table?
TanStack Table is a headless table library. It handles all the logic (sorting, filtering, pagination) but gives you full control over the markup and styling.

## Why Use TanStack Table?

### The Problem It Solves
- Building data tables from scratch is tedious
- Existing table libraries are hard to customize
- Need sorting, filtering, pagination, column resizing

TanStack Table gives you the logic without dictating the UI.

### When to Use
- Data tables/grids
- When you need sorting, filtering, pagination
- When you need column resizing/reordering
- When you need full UI control

## Installation
\`\`\`bash
npm install @tanstack/react-table
\`\`\`

## Usage

\`\`\`tsx
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';

const columns = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Email', accessorKey: 'email' },
  { header: 'Age', accessorKey: 'age' },
];

function UserTable({ data }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map(header => (
              <th key={header.id} onClick={header.column.getToggleSortingHandler()}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map(row => (
          <tr key={row.id}>
            {row.getVisibleCells().map(cell => (
              <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
\`\`\`

## Key Features
- Sorting (single/multi column)
- Filtering (text, number, date)
- Pagination (client/server)
- Column resizing
- Column reordering
- Row selection
- Virtual scrolling (with adapter)`,
    },
    {
      name: "Sonner",
      slug: "sonner",
      description: "Modern toast library by the creator of Vercel. Beautiful, minimal, supports promises.",
      category: "Notifications",
      order: 20,
      website: "https://sonner.emilkowal.ski",
      content: `# Sonner

## What is Sonner?
Sonner is a modern toast notification library created by Emil Kowalski (Vercel). It's beautiful, minimal, and supports promise-based toasts.

## Why Use Sonner?

### The Problem It Solves
- Most toast libraries are heavy and outdated
- Promise-based toasts (loading → success/error) are complex
- Styling is hard to customize

Sonner is lightweight, beautiful, and has a great API.

### When to Use
- Success/error notifications
- Promise-based toasts
- When you want a modern, clean look

## Installation
\`\`\`bash
npm install sonner
\`\`\`

## Usage

\`\`\`tsx
import { Toaster, toast } from 'sonner';

function App() {
  return (
    <>
      <Toaster />
      <button onClick={() => toast.success('Saved!')}>Save</button>
      <button onClick={() => toast.error('Failed!')}>Error</button>
      <button onClick={() => toast('Custom message')}>Custom</button>
    </>
  );
}
\`\`\`

## Promise Toasts
\`\`\`tsx
toast.promise(fetch('/api/save'), {
  loading: 'Saving...',
  success: 'Done!',
  error: 'Failed!',
});
\`\`\`

## Customization
\`\`\`tsx
<Toaster
  position="bottom-right"
  theme="dark"
  toastOptions={{
    className: 'my-toast',
    duration: 4000,
  }}
/>
\`\`\``,
    },
    {
      name: "React Hot Toast",
      slug: "react-hot-toast",
      description: "Lightweight toast notifications with customizable styles and animations.",
      category: "Notifications",
      order: 21,
      website: "https://react-hot-toast.com",
      content: `# React Hot Toast

## What is React Hot Toast?
React Hot Toast is a lightweight, customizable toast notification library for React.

## Why Use React Hot Toast?

### The Problem It Solves
- Need simple, lightweight toast notifications
- Want customizable styling
- Want smooth animations

### When to Use
- Simple success/error notifications
- When you want lightweight bundle
- When you want to style toasts with CSS

## Installation
\`\`\`bash
npm install react-hot-toast
\`\`\`

## Usage

\`\`\`tsx
import toast, { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster />
      <button onClick={() => toast.success('Great!')}>Success</button>
      <button onClick={() => toast.error('Oops!')}>Error</button>
      <button onClick={() => toast('Custom')}>Custom</button>
    </>
  );
}
\`\`\`

## With Promises
\`\`\`tsx
const loadData = toast.promise(fetchData(), {
  loading: 'Loading...',
  success: 'Data loaded!',
  error: 'Could not load data',
});
\`\`\`

## Custom Styles
\`\`\`tsx
toast.success('Success!', {
  style: {
    background: '#18181b',
    color: '#fff',
    border: '1px solid #27272a',
  },
});
\`\`\``,
    },
    {
      name: "Vitest + React Testing Library",
      slug: "vitest-rtl",
      description: "Unit and component testing with fast Vite-powered tests and behavior-based testing.",
      category: "Testing",
      order: 22,
      website: "https://vitest.dev",
      content: `# Vitest + React Testing Library

## What is Vitest?
Vitest is a fast unit test framework powered by Vite. React Testing Library (RTL) helps you test components the way users interact with them.

## Why Use Vitest + RTL?

### The Problem It Solves
- Jest is slow for large projects
- Testing implementation details leads to brittle tests
- Need a fast test runner that matches Vite config

Vitest is fast (Vite-powered) and RTL tests behavior, not implementation.

### When to Use
- Unit tests for functions and hooks
- Component tests
- When you want fast test runs
- When testing React components

## Installation
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
\`\`\`

## Setup

\`\`\`typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
});
\`\`\`

\`\`\`typescript
// src/test/setup.ts
import '@testing-library/jest-dom';
\`\`\`

## Usage

\`\`\`tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Counter from './Counter';

describe('Counter', () => {
  it('increments count on click', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('+1'));
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('resets count', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('+1'));
    fireEvent.click(screen.getByText('+1'));
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });
});
\`\`\`

## Key Principles
- **Test behavior, not implementation** — test what the user sees
- **Use accessible queries** — getByRole, getByLabelText
- **Don't test internal state** — test the output`,
    },
    {
      name: "Storybook",
      slug: "storybook",
      description: "UI development environment for building and testing components in isolation.",
      category: "DevTools",
      order: 23,
      website: "https://storybook.js.org",
      content: `# Storybook

## What is Storybook?
Storybook is a UI development environment for building, documenting, and testing components in isolation. It lets you browse a component library, view different states, and interactively develop and test components.

## Why Use Storybook?

### The Problem It Solves
- Building components inside your full app is slow (needs data, routing, etc.)
- Hard to see all component variations
- No visual documentation
- Manual testing of every state

Storybook lets you develop and preview components independently.

### When to Use
- Building a component library
- Documenting UI components
- Visual regression testing
- Developing components before the backend is ready
- Sharing component designs with designers/PMs

## Installation
\`\`\`bash
npx storybook@latest init
\`\`\`

## Writing Stories

\`\`\`tsx
import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: 'Primary', variant: 'primary' },
};

export const Secondary: Story = {
  args: { children: 'Secondary', variant: 'secondary' },
};

export const Large: Story = {
  args: { children: 'Large', size: 'lg' },
};
\`\`\`

## Key Features
- **Docs** — auto-generated component documentation
- **Controls** — interactive prop editing
- **Actions** — log events when interacting
- **Viewport** — test responsive designs
- **Themes** — switch between themes
- **Toolbars** — add custom tools`,
    },
    {
      name: "Cypress",
      slug: "cypress",
      description: "End-to-end testing framework for modern web applications. Fast, reliable, and easy to write.",
      category: "Testing",
      order: 24,
      website: "https://www.cypress.io",
      content: `# Cypress

## What is Cypress?
Cypress is an end-to-end (E2E) testing framework that runs in the browser. It lets you write tests that simulate real user interactions — clicking, typing, navigating — and verify the app works correctly.

## Why Use Cypress?

### The Problem It Solves
- Manual testing is slow and error-prone
- Unit tests don't catch integration issues
- Selenium is complex and flaky

Cypress is fast, reliable, and has a great developer experience.

### When to Use
- E2E testing (full user flows)
- Integration testing
- Visual regression testing
- When you need time-travel debugging

## Installation
\`\`\`bash
npm install -D cypress
npx cypress open
\`\`\`

## Writing Tests

\`\`\`typescript
describe('Login', () => {
  it('logs in successfully', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('user@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome back');
  });

  it('shows error for invalid credentials', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('wrong@example.com');
    cy.get('input[name="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials');
  });
});
\`\`\`

## Key Features
- **Time Travel** — debug by going back in time
- **Screenshots/Videos** — automatic on failure
- **Network Stubbing** — mock API responses
- **Real Browser** — runs in actual Chrome/Edge/Firefox
- **Auto Wait** — automatically waits for elements
- **Command Chaining** — readable, chainable API`,
    },
    {
      name: "Playwright",
      slug: "playwright",
      description: "Cross-browser testing framework by Microsoft. Test across Chromium, Firefox, and WebKit.",
      category: "Testing",
      order: 25,
      website: "https://playwright.dev",
      content: `# Playwright

## What is Playwright?
Playwright is a cross-browser testing framework by Microsoft. It supports Chromium, Firefox, and WebKit, and provides APIs for testing web apps across all major browsers.

## Why Use Playwright?

### The Problem It Solves
- Testing across browsers is complex
- Different browsers have different behaviors
- Need reliable, fast E2E tests

Playwright runs tests across all browsers from one API.

### When to Use
- Cross-browser testing
- E2E testing
- Visual regression testing
- When you need multi-browser support
- API testing

## Installation
\`\`\`bash
npm install -D @playwright/test
npx playwright install
\`\`\`

## Writing Tests

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('logs in successfully', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('text=Welcome back')).toBeVisible();
});
\`\`\`

## Key Features
- **Multi-Browser** — Chromium, Firefox, WebKit
- **Auto-Wait** — waits for elements to be ready
- **Codegen** — record tests by interacting with the page
- **Trace Viewer** — debug test failures visually
- **Network Interception** — mock APIs
- **Parallel Execution** — run tests in parallel`,
    },
    {
      name: "clsx",
      slug: "clsx",
      description: "Tiny utility for constructing className strings conditionally. Pairs perfectly with Tailwind.",
      category: "Utilities",
      order: 26,
      website: "https://github.com/lukeed/clsx",
      content: `# clsx

## What is clsx?
clsx is a tiny (228B) utility for constructing \`className\` strings conditionally. It replaces ugly ternary operators and array joins.

## Why Use clsx?

### The Problem It Solves
\`\`\`tsx
// Without clsx — ugly and hard to read
<div className={
  isActive ? 'bg-indigo-500 text-white' : 'bg-zinc-800 text-zinc-400'
}>

// With clsx — clean and readable
<div className={clsx(
  isActive && 'bg-indigo-500 text-white',
  'bg-zinc-800 text-zinc-400'
)}>
\`\`\`

### When to Use
- Any time you conditionally apply classes
- With Tailwind CSS
- When building component libraries

## Installation
\`\`\`bash
npm install clsx
\`\`\`

## Usage

\`\`\`tsx
import clsx from 'clsx';

// Conditional classes
<div className={clsx(isActive && 'active', isDisabled && 'disabled')} />

// Object syntax
<div className={clsx({ active: isActive, disabled: isDisabled })} />

// Arrays
<div className={clsx(['base', isActive && 'active'])} />

// With tailwind-merge
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | false)[]) {
  return twMerge(clsx(inputs));
}

// Usage
<div className={cn('px-4 py-2', isLarge && 'px-8 py-4')} />
\`\`\``,
    },
    {
      name: "tailwind-merge",
      slug: "tailwind-merge",
      description: "Intelligently merge Tailwind CSS classes without conflicts. Pairs with clsx.",
      category: "Utilities",
      order: 27,
      website: "https://github.com/dcastil/tailwind-merge",
      content: `# tailwind-merge

## What is tailwind-merge?
tailwind-merge intelligently merges Tailwind CSS classes without conflicts. It resolves conflicting classes (e.g., \`px-4\` + \`px-8\` = \`px-8\`).

## Why Use tailwind-merge?

### The Problem It Solves
\`\`\`tsx
// Problem: both classes apply, last one wins
<div className="px-4 px-8" /> // px-8 wins

// With tailwind-merge: intelligent merge
import { twMerge } from 'tailwind-merge';
twMerge('px-4 px-8'); // 'px-8'
twMerge('bg-red-500 bg-blue-500'); // 'bg-blue-500'
twMerge('p-4 m-4'); // 'p-4 m-4' (no conflict)
\`\`\`

### When to Use
- Building component libraries with Tailwind
- When passing className props that may conflict
- With clsx for the ultimate combo

## Installation
\`\`\`bash
npm install tailwind-merge
\`\`\`

## Usage

\`\`\`tsx
import { twMerge } from 'tailwind-merge';

twMerge('px-4 px-8');           // 'px-8'
twMerge('text-red-500 text-blue-500'); // 'text-blue-500'
twMerge('p-4 m-4');             // 'p-4 m-4' (different utilities)
twMerge('bg-red-500 text-white', 'bg-blue-500'); // 'bg-blue-500 text-white'

// The killer combo: clsx + tailwind-merge
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | false | null)[]) {
  return twMerge(clsx(inputs));
}

// Usage
<div className={cn(
  'px-4 py-2 bg-zinc-800',
  isActive && 'bg-indigo-500',
  isLarge && 'px-8 py-4'
)} />
\`\`\``,
    },
    {
      name: "React Markdown",
      slug: "react-markdown",
      description: "Render Markdown in React with safe rendering and customizable components.",
      category: "Markdown",
      order: 28,
      website: "https://github.com/remarkjs/react-markdown",
      content: `# React Markdown

## What is React Markdown?
React Markdown is a library for rendering Markdown content as React components. It's safe (no XSS), customizable, and supports plugins.

## Why Use React Markdown?

### The Problem It Solves
- Rendering Markdown with \`dangerouslySetInnerHTML\` is unsafe
- Need to customize how Markdown elements render
- Want to add syntax highlighting, links, etc.

React Markdown renders Markdown safely as React components.

### When to Use
- Rendering blog post content
- Displaying user-submitted Markdown
- Documentation sites
- Chat applications

## Installation
\`\`\`bash
npm install react-markdown
\`\`\`

## Usage

\`\`\`tsx
import ReactMarkdown from 'react-markdown';

function MarkdownPreview({ content }: { content: string }) {
  return <ReactMarkdown>{content}</ReactMarkdown>;
}
\`\`\`

## Custom Components

\`\`\`tsx
import ReactMarkdown from 'react-markdown';

function Markdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ children }) => <h1 className="text-3xl font-bold">{children}</h1>,
        h2: ({ children }) => <h2 className="text-2xl font-semibold">{children}</h2>,
        a: ({ href, children }) => (
          <a href={href} className="text-indigo-400 hover:underline" target="_blank">
            {children}
          </a>
        ),
        code: ({ children, className }) => (
          <code className={className ? 'bg-zinc-800 px-2 py-1 rounded' : ''}>
            {children}
          </code>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
\`\`\``,
    },
    {
      name: "react-syntax-highlighter",
      slug: "react-syntax-highlighter",
      description: "Syntax highlighting for React. Supports Prism and Highlight.js with many themes.",
      category: "Markdown",
      order: 29,
      website: "https://www.npmjs.com/package/react-syntax-highlighter",
      content: `# react-syntax-highlighter

## What is react-syntax-highlighter?
A syntax highlighting component for React. It supports Prism and Highlight.js engines with hundreds of themes.

## Why Use react-syntax-highlighter?

### The Problem It Solves
- Need to display code snippets with syntax highlighting
- Manual highlighting is complex
- Need support for many languages

### When to Use
- Blog posts with code blocks
- Documentation sites
- Code playgrounds
- Any app showing code

## Installation
\`\`\`bash
npm install react-syntax-highlighter
\`\`\`

## Usage

\`\`\`tsx
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <SyntaxHighlighter language={language} style={oneDark}>
      {code}
    </SyntaxHighlighter>
  );
}

// Usage
<CodeBlock
  language="typescript"
  code={\`function greet(name: string) {
  return \\\`Hello, \\\${name}!\\\`;
}\`}
/>
\`\`\`

## Available Themes
- \`oneDark\` — dark theme (popular)
- \`oneLight\` — light theme
- \`dracula\` — Dracula theme
- \`nord\` — Nord theme
- \`vsDark\` — VS Code dark
- \`atomDark\` — Atom dark
- \`materialDark\` — Material dark
- \`github\` — GitHub style`,
    },
    {
      name: "dnd-kit",
      slug: "dnd-kit",
      description: "Modern drag and drop toolkit. Lightweight, accessible, and performant.",
      category: "Drag & Drop",
      order: 30,
      website: "https://dndkit.com",
      content: `# dnd-kit

## What is dnd-kit?
dnd-kit is a modern, lightweight, accessible drag and drop toolkit for React. It provides primitives for building drag and drop interfaces.

## Why Use dnd-kit?

### The Problem It Solves
- \`react-beautiful-dnd\` is deprecated
- Native HTML drag and drop is complex and inconsistent
- Need accessible drag and drop

dnd-kit is modern, accessible, and well-maintained.

### When to Use
- Sortable lists/grids
- Kanban boards
- Drag and drop forms
- Any UI requiring drag interactions

## Installation
\`\`\`bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
\`\`\`

## Basic Usage

\`\`\`tsx
import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableItem({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      Drag handle
    </div>
  );
}

function SortableList({ items }: { items: string[] }) {
  const [items, setItems] = useState(['1', '2', '3']);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        {items.map((id) => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );
}
\`\`\``,
    },
    {
      name: "react-intersection-observer",
      slug: "react-intersection-observer",
      description: "React wrapper for Intersection Observer API. Detect when elements enter/leave viewport.",
      category: "Utilities",
      order: 31,
      website: "https://github.com/thebuilder/react-intersection-observer",
      content: `# react-intersection-observer

## What is react-intersection-observer?
A React wrapper for the Intersection Observer API. It makes it easy to detect when elements enter or leave the viewport.

## Why Use react-intersection-observer?

### The Problem It Solves
- Implementing infinite scroll manually is complex
- Need to lazy load images/components
- Want to trigger animations on scroll
- Need to track element visibility

react-intersection-observer handles all of this.

### When to Use
- Infinite scroll
- Lazy loading images/components
- Scroll-triggered animations
- Tracking ad impressions
- Load more on scroll

## Installation
\`\`\`bash
npm install react-intersection-observer
\`\`\`

## Usage

\`\`\`tsx
import { useInView } from 'react-intersection-observer';

function LazyImage({ src, alt }: { src: string; alt: string }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref}>
      {inView ? <img src={src} alt={alt} /> : <div className="h-48 bg-zinc-800" />}
    </div>
  );
}
\`\`\`

## Infinite Scroll

\`\`\`tsx
import { useInView } from 'react-intersection-observer';

function InfiniteList({ items, loadMore }: { items: Item[]; loadMore: () => void }) {
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) loadMore();
  }, [inView, loadMore]);

  return (
    <div>
      {items.map((item) => <div key={item.id}>{item.name}</div>)}
      <div ref={ref}>Loading more...</div>
    </div>
  );
}
\`\`\``,
    },
    {
      name: "i18next",
      slug: "i18next",
      description: "Internationalization framework. Add multi-language support to your React app.",
      category: "Internationalization",
      order: 32,
      website: "https://www.i18next.com",
      content: `# i18next

## What is i18next?
i18next is an internationalization (i18n) framework. It helps you add multi-language support to your app — translations, plurals, interpolation, and more.

## Why Use i18next?

### The Problem It Solves
- Hardcoding text strings everywhere
- Need to support multiple languages
- Pluralization is complex
- Date/number formatting varies by locale

i18next handles all of this.

### When to Use
- Multi-language apps
- Apps targeting international users
- When you need RTL support
- When you need locale-specific formatting

## Installation
\`\`\`bash
npm install i18next react-i18next
\`\`\`

## Setup

\`\`\`tsx
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome',
      greeting: 'Hello, {{name}}!',
      items_zero: 'No items',
      items_one: '1 item',
      items_other: '{{count}} items',
    },
  },
  es: {
    translation: {
      welcome: 'Bienvenido',
      greeting: 'Hola, {{name}}!',
      items_zero: 'Sin artículos',
      items_one: '1 artículo',
      items_other: '{{count}} artículos',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  interpolation: { escapeValue: false },
});
\`\`\`

## Usage

\`\`\`tsx
import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('greeting', { name: 'Alice' })}</p>
      <p>{t('items', { count: 5 })}</p>
      <button onClick={() => i18n.changeLanguage('es')}>Español</button>
    </div>
  );
}
\`\`\``,
    },
    {
      name: "Swiper",
      slug: "swiper",
      description: "Modern mobile touch slider and carousel. Hardware accelerated with beautiful transitions.",
      category: "Carousel",
      order: 33,
      website: "https://swiperjs.com",
      content: `# Swiper

## What is Swiper?
Swiper is the most modern mobile touch slider with hardware accelerated transitions. It's lightweight, fast, and supports touch/swipe interactions.

## Why Use Swiper?

### The Problem It Solves
- Building carousels from scratch is complex
- Touch interactions are hard to implement
- Need smooth, hardware-accelerated animations
- Need responsive carousels

Swiper handles all of this.

### When to Use
- Image carousels/sliders
- Product galleries
- Testimonial sliders
- Any swipeable content

## Installation
\`\`\`bash
npm install swiper
\`\`\`

## Usage

\`\`\`tsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function Carousel() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
    >
      <SwiperSlide><img src="/slide1.jpg" alt="Slide 1" /></SwiperSlide>
      <SwiperSlide><img src="/slide2.jpg" alt="Slide 2" /></SwiperSlide>
      <SwiperSlide><img src="/slide3.jpg" alt="Slide 3" /></SwiperSlide>
    </Swiper>
  );
}
\`\`\`

## Key Features
- Touch/swipe support
- Responsive
- Loop mode
- Autoplay
- Navigation arrows/pagination
- Free mode
- Cube/coverflow/fade effects
- Virtual slides (for large lists)`,
    },
    {
      name: "Apollo Client",
      slug: "apollo-client",
      description: "GraphQL client with caching, error handling, and real-time subscriptions.",
      category: "Data Fetching",
      order: 34,
      website: "https://www.apollographql.com/docs/react",
      content: `# Apollo Client

## What is Apollo Client?
Apollo Client is a GraphQL client for React. It manages the combination of remote and local data with caching, error handling, and real-time updates.

## Why Use Apollo Client?

### The Problem It Solves
- REST APIs require multiple calls for related data
- No built-in caching for GraphQL
- Need to manage loading/error states manually
- Real-time updates are complex

Apollo Client handles caching, normalization, and real-time subscriptions.

### When to Use
- Your backend uses GraphQL
- You need intelligent caching
- You need real-time subscriptions
- You want type-safe GraphQL queries

## Installation
\`\`\`bash
npm install @apollo/client graphql
\`\`\`

## Setup

\`\`\`tsx
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://api.example.com/graphql',
  cache: new InMemoryCache(),
});

function App() {
  return (
    <ApolloProvider client={client}>
      <MyApp />
    </ApolloProvider>
  );
}
\`\`\`

## Usage

\`\`\`tsx
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_USERS = gql\`
  query GetUsers {
    users {
      id
      name
      email
    }
  }
\`;

const ADD_USER = gql\`
  mutation AddUser($name: String!, $email: String!) {
    addUser(name: $name, email: $email) {
      id
      name
    }
  }
\`;

function Users() {
  const { loading, error, data } = useQuery(GET_USERS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
    <ul>
      {data.users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\``,
    },
    {
      name: "uuid",
      slug: "uuid",
      description: "Generate RFC-compliant UUIDs. Essential for unique IDs in databases and sessions.",
      category: "Utilities",
      order: 35,
      website: "https://github.com/uuidjs/uuid",
      content: `# uuid

## What is uuid?
uuid is a library for generating RFC-compliant UUIDs (Universally Unique Identifiers). It creates unique IDs that are virtually impossible to collide.

## Why Use uuid?

### The Problem It Solves
- \`Math.random()\` isn't unique enough for IDs
- Need globally unique IDs for database records
- Need session IDs, tracking IDs, etc.

uuid generates proper UUIDs that are unique across systems.

### When to Use
- Database record IDs (as alternative to auto-increment)
- Session IDs
- Tracking IDs
- Any time you need a unique identifier

## Installation
\`\`\`bash
npm install uuid
\`\`\`

## Usage

\`\`\`tsx
import { v4 as uuidv4 } from 'uuid';

// Generate UUID
const id = uuidv4(); // '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'

// In a component
function TodoApp() {
  const addTodo = (text: string) => {
    const newTodo = { id: uuidv4(), text, done: false };
    setTodos(prev => [...prev, newTodo]);
  };
}
\`\`\`

## UUID Versions
- **v4** — random (most common)
- **v1** — timestamp-based
- **v5** — namespace-based (deterministic)`,
    },
    {
      name: "Formik",
      slug: "formik",
      description: "The original React form library. Build, validate, and submit forms with ease.",
      category: "Forms",
      order: 36,
      website: "https://formik.org",
      content: `# Formik

## What is Formik?
Formik is one of the most popular form libraries for React. It handles form state, validation, errors, and submission.

## Why Use Formik?

### The Problem It Solves
- Forms require lots of boilerplate (onChange, onBlur, state)
- Validation logic is scattered
- Error handling is manual
- Touch/dirty tracking is complex

Formik handles all of this.

### When to Use
- Complex forms with many fields
- When you need validation
- When migrating from older React code
- Forms with dynamic fields

**Note:** React Hook Form is generally recommended for new projects (faster, less re-renders). Formik is still great for existing projects.

## Installation
\`\`\`bash
npm install formik
\`\`\`

## Usage

\`\`\`tsx
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const SignupSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(8, 'Min 8 characters').required('Required'),
});

function SignupForm() {
  return (
    <Formik
      initialValues={{ name: '', email: '', password: '' }}
      validationSchema={SignupSchema}
      onSubmit={(values, { setSubmitting }) => {
        setTimeout(() => {
          console.log(values);
          setSubmitting(false);
        }, 400);
      }}
    >
      {({ isSubmitting }) => (
        <Form>
          <Field name="name" placeholder="Name" />
          <ErrorMessage name="name" component="div" />

          <Field name="email" type="email" placeholder="Email" />
          <ErrorMessage name="email" component="div" />

          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="div" />

          <button type="submit" disabled={isSubmitting}>
            Sign Up
          </button>
        </Form>
      )}
    </Formik>
  );
}
\`\`\``,
    },
    {
      name: "usehooks-ts",
      slug: "usehooks-ts",
      description: "Collection of essential React hooks. TypeScript-first, SSR-safe, and well-tested.",
      category: "Utilities",
      order: 37,
      website: "https://usehooks-ts.com",
      content: `# usehooks-ts

## What is usehooks-ts?
A collection of essential React hooks, written in TypeScript. Each hook is SSR-safe, well-tested, and tree-shakeable.

## Why Use usehooks-ts?

### The Problem It Solves
- Writing common hooks from scratch every time
- Need SSR-safe hooks
- Want TypeScript-first hooks

### Available Hooks
- \`useDebounce\` — debounce values
- \`useToggle\` — boolean toggle
- \`useCounter\` — counter with increment/decrement
- \`useLocalStorage\` — persist state in localStorage
- \`useSessionStorage\` — persist in sessionStorage
- \`useMediaQuery\` — match media queries
- \`useWindowSize\` — track window size
- \`useOnlineStatus\` — detect online/offline
- \`useClipboard\` — copy to clipboard
- \`useEventListener\` — add event listeners
- \`useInterval\` — setInterval with React
- \`useTimeout\` — setTimeout with React
- \`usePrevious\` — track previous value
- \`useMount\` — run on mount
- \`useUnmount\` — run on unmount

## Installation
\`\`\`bash
npm install usehooks-ts
\`\`\`

## Usage

\`\`\`tsx
import { useDebounce, useToggle, useLocalStorage, useMediaQuery } from 'usehooks-ts';

function App() {
  const [isDark, toggleDark] = useToggle(false);
  const [value, setValue] = useLocalStorage('key', 'initial');
  const isMobile = useMediaQuery('(max-width: 768px)');
  const debouncedSearch = useDebounce(searchTerm, 300);

  return (
    <div>
      <p>Dark mode: {isDark ? 'Yes' : 'No'}</p>
      <button onClick={toggleDark}>Toggle</button>
      <input value={value} onChange={e => setValue(e.target.value)} />
    </div>
  );
}
\`\`\``,
    },
    {
      name: "Fabric.js",
      slug: "fabric-js",
      description: "Powerful JavaScript canvas library. Draw, manipulate, and animate objects on HTML5 canvas.",
      category: "Canvas",
      order: 38,
      website: "http://fabricjs.com",
      content: `# Fabric.js

## What is Fabric.js?
Fabric.js is a powerful and elegant JavaScript HTML5 canvas library. It provides an interactive object model on top of the canvas element and supports canvas rendering.

## Why Use Fabric.js?

### The Problem It Solves
- Raw Canvas API is low-level and tedious
- Need to make canvas objects interactive (drag, resize, rotate)
- Need object serialization (save/load canvas state)
- Need vector editing capabilities

Fabric.js gives you an object model on top of canvas.

### When to Use
- Drawing apps (paint, whiteboard)
- Image editors
- Diagrams and flowcharts
- Interactive canvas applications
- SVG to canvas conversion

## Installation
\`\`\`bash
npm install fabric
\`\`\`

## Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import { Canvas, Rect, Circle, Textbox } from 'fabric';

function DrawingApp() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = new Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#1a1a1a',
    });

    // Add shapes
    const rect = new Rect({
      left: 100, top: 100, width: 150, height: 100,
      fill: '#6366f1', rx: 10, ry: 10,
    });

    const circle = new Circle({
      left: 300, top: 150, radius: 50,
      fill: '#ec4899',
    });

    const text = new Textbox('Hello Fabric!', {
      left: 100, top: 300, fontSize: 24, fill: '#ffffff',
    });

    canvas.add(rect, circle, text);

    return () => canvas.dispose();
  }, []);

  return <canvas ref={canvasRef} />;
}
\`\`\`

## Key Features
- **Object Model** — add, remove, manipulate objects
- **Interactivity** — drag, resize, rotate objects
- **Serialization** — save/load canvas as JSON
- **SVG Import** — convert SVG to canvas objects
- **Animation** — animate object properties
- **Filters** — apply image filters
- **Events** — mouse/selection events on objects`,
    },
    {
      name: "Konva",
      slug: "konva",
      description: "2D canvas framework for desktop and mobile apps. React wrapper included.",
      category: "Canvas",
      order: 39,
      website: "https://konvajs.org",
      content: `# Konva

## What is Konva?
Konva is a 2D canvas framework for desktop and mobile applications. It provides a React wrapper (react-konva) for declarative canvas drawing.

## Why Use Konva?

### The Problem It Solves
- Raw Canvas API is imperative (not declarative)
- Need React state to control canvas
- Need event handling on canvas objects

Konva + react-konva lets you use React components for canvas.

### When to Use
- Drawing/whiteboard apps
- Image editors
- Games (2D)
- Diagrams and charts
- Interactive visualizations

## Installation
\`\`\`bash
npm install konva react-konva
\`\`\`

## Usage

\`\`\`tsx
import { Stage, Layer, Rect, Circle, Text, Line } from 'react-konva';
import { useState } from 'react';

function DrawingApp() {
  const [shapes, setShapes] = useState([
    { type: 'rect', x: 50, y: 50, width: 100, height: 100, fill: '#6366f1' },
    { type: 'circle', x: 250, y: 100, radius: 50, fill: '#ec4899' },
  ]);

  return (
    <Stage width={800} height={600}>
      <Layer>
        {shapes.map((shape, i) => {
          if (shape.type === 'rect') {
            return <Rect key={i} {...shape} draggable />;
          }
          if (shape.type === 'circle') {
            return <Circle key={i} {...shape} draggable />;
          }
        })}
        <Line
          points={[0, 0, 100, 100, 200, 0]}
          stroke="#22c55e"
          strokeWidth={3}
          tension={0.5}
        />
      </Layer>
    </Stage>
  );
}
\`\`\`

## Key Features
- **React Integration** — use React components for canvas
- **Declarative** — describe what to draw, not how
- **Events** — click, drag, transform events
- **Animation** — built-in animation support
- **Layers** — organize objects in layers
- **Drag & Drop** — built-in draggable support
- **Touch Support** — works on mobile`,
    },
    {
      name: "Paper.js",
      slug: "paper-js",
      description: "Vector graphics scripting framework. Create SVG and canvas graphics with a clean API.",
      category: "Canvas",
      order: 40,
      website: "http://paperjs.org",
      content: `# Paper.js

## What is Paper.js?
Paper.js is an open-source vector graphics scripting framework that runs on top of HTML5 Canvas. It provides a clean API for working with paths, curves, and vector graphics.

## Why Use Paper.js?

### The Problem It Solves
- Drawing complex vector graphics on canvas is hard
- Need path manipulation, boolean operations
- Need SVG export/import

Paper.js makes vector graphics easy.

### When to Use
- Vector graphics editing
- Generative art
- Interactive diagrams
- SVG manipulation

## Installation
\`\`\`bash
npm install paper
\`\`\`

## Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import paper from 'paper';

function VectorDrawing() {
  const canvasRef = useRef(null);

  useEffect(() => {
    paper.setup(canvasRef.current);

    // Draw paths
    const path = new paper.Path.Circle({
      center: [100, 100],
      radius: 50,
      fillColor: '#6366f1',
      strokeColor: '#818cf8',
      strokeWidth: 2,
    });

    // Draw a complex path
    const star = new paper.Path.Star({
      center: [300, 150],
      points: 5,
      radius1: 50,
      radius2: 25,
      fillColor: '#f59e0b',
    });

    // Boolean operations
    const result = path.subtract(star);
  }, []);

  return <canvas ref={canvasRef} />;
}
\`\`\`

## Key Features
- **Path Operations** — boolean, intersection, union
- **SVG Import/Export** — work with SVG files
- **Event Handling** — mouse events on paths
- **Animation** — animate path properties
- **Placed Symbol** — reusable graphics
- **Raster** — image support on canvas`,
    },
    {
      name: "Three.js",
      slug: "three-js",
      description: "3D graphics library for the web. Create 3D scenes, animations, and games in the browser.",
      category: "3D Graphics",
      order: 41,
      website: "https://threejs.org",
      content: `# Three.js

## What is Three.js?
Three.js is a powerful 3D graphics library that uses WebGL to render 3D scenes in the browser. It's the most popular 3D library for the web.

## Why Use Three.js?

### The Problem It Solves
- WebGL is extremely low-level and complex
- 3D math is hard (matrices, quaternions, vectors)
- Need lighting, materials, textures, cameras

Three.js provides a high-level API for 3D graphics.

### When to Use
- 3D product configurators
- Interactive 3D visualizations
- 3D games
- AR/VR experiences
- Architectural visualization
- Data visualization in 3D

## Installation
\`\`\`bash
npm install three
\`\`\`

## Basic Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function Scene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(800, 600);
    mountRef.current?.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x6366f1 });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // Lighting
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x404040));

    camera.position.z = 3;

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => renderer.dispose();
  }, []);

  return <div ref={mountRef} />;
}
\`\`\`

## Key Features
- **Geometries** — Box, Sphere, Cylinder, Plane, etc.
- **Materials** — Standard, Phong, Toon, Wireframe
- **Lights** — Directional, Point, Spot, Ambient
- **Textures** — Image, Video, Canvas textures
- **Animations** — Keyframe, morph targets, skeletal
- **Loaders** — GLTF, OBJ, FBX, Collada
- **Post-processing** — Bloom, SSAO, DOF`,
    },
    {
      name: "React Three Fiber",
      slug: "react-three-fiber",
      description: "React renderer for Three.js. Build 3D scenes declaratively with React components.",
      category: "3D Graphics",
      order: 42,
      website: "https://r3f.docs.pmnd.rs",
      content: `# React Three Fiber

## What is React Three Fiber?
React Three Fiber (R3F) is a React renderer for Three.js. It lets you build 3D scenes declaratively using React components instead of the imperative Three.js API.

## Why Use React Three Fiber?

### The Problem It Solves
- Three.js is imperative (create, update, dispose)
- Hard to integrate with React state
- Manual scene management

R3F makes Three.js declarative — you describe the scene, React handles the rest.

### When to Use
- Building 3D apps with React
- 3D product configurators
- Interactive 3D visualizations
- When you want React's component model for 3D

## Installation
\`\`\`bash
npm install three @react-three/fiber @react-three/drei
\`\`\`

## Usage

\`\`\`tsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, Sphere } from '@react-three/drei';

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      <Box args={[1, 1, 1]} position={[-1.5, 0, 0]}>
        <meshStandardMaterial color="#6366f1" />
      </Box>

      <Sphere args={[0.5]} position={[1.5, 0, 0]}>
        <meshStandardMaterial color="#ec4899" />
      </Sphere>

      <OrbitControls />
    </Canvas>
  );
}
\`\`\`

## Drei (Helper Library)
\`\`\`tsx
import { OrbitControls, PerspectiveCamera, Text, Float, MeshDistortMaterial } from '@react-three/drei';

function Scene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <Float speed={2} rotationIntensity={0.5}>
        <Text fontSize={0.5} color="#6366f1">
          Hello 3D!
        </Text>
      </Float>
      <MeshDistortMaterial color="#ec4899" distort={0.3} speed={2} />
      <OrbitControls />
    </Canvas>
  );
}
\`\`\``,
    },
    {
      name: "Chart.js",
      slug: "chart-js",
      description: "Simple yet flexible charting library. Create beautiful charts with minimal configuration.",
      category: "Charts & Graphs",
      order: 43,
      website: "https://www.chartjs.org",
      content: `# Chart.js

## What is Chart.js?
Chart.js is a simple yet flexible JavaScript charting library. It creates responsive, animated charts using the HTML5 canvas element.

## Why Use Chart.js?

### The Problem It Solves
- Need charts in your app (bar, line, pie, etc.)
- Raw SVG/canvas charts are complex
- Need responsive, animated charts

Chart.js makes charts easy with sensible defaults.

### When to Use
- Dashboards
- Data visualization
- Reports
- Analytics pages
- Any app needing charts

## Installation
\`\`\`bash
npm install chart.js react-chartjs-2
\`\`\`

## Usage

\`\`\`tsx
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement,
  Title, Tooltip, Legend
);

function Dashboard() {
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3, 5, 2],
      borderColor: '#6366f1',
      tension: 0.4,
    }],
  };

  const pieData = {
    labels: ['Red', 'Blue', 'Yellow'],
    datasets: [{
      data: [300, 50, 100],
      backgroundColor: ['#ef4444', '#3b82f6', '#eab308'],
    }],
  };

  return (
    <div>
      <Line data={lineData} />
      <Bar data={lineData} />
      <Pie data={pieData} />
      <Doughnut data={pieData} />
    </div>
  );
}
\`\`\`

## Chart Types
- Line, Bar, Radar, Doughnut, Pie, Polar Area, Bubble, Scatter`,
    },
    {
      name: "Recharts",
      slug: "recharts",
      description: "Composable charting library built with React and D3. Declarative, lightweight, and beautiful.",
      category: "Charts & Graphs",
      order: 44,
      website: "https://recharts.org",
      content: `# Recharts

## What is Recharts?
Recharts is a composable charting library built with React and D3. It provides declarative React components for building charts.

## Why Use Recharts?

### The Problem It Solves
- Chart.js is canvas-based (hard to style with CSS)
- D3 is complex to learn
- Need React-native chart components

Recharts gives you React components you can style and compose.

### When to Use
- Dashboards with React
- When you need CSS-styled charts
- When you want composable chart components

## Installation
\`\`\`bash
npm install recharts
\`\`\`

## Usage

\`\`\`tsx
import {
  LineChart, Line, BarChart, Bar,
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Jan', sales: 4000, profit: 2400 },
  { name: 'Feb', sales: 3000, profit: 1398 },
  { name: 'Mar', sales: 5000, profit: 3800 },
  { name: 'Apr', sales: 2780, profit: 3908 },
];

function Dashboard() {
  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="#6366f1" />
          <Line type="monotone" dataKey="profit" stroke="#22c55e" />
        </LineChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#6366f1" />
          <Bar dataKey="profit" fill="#22c55e" />
        </BarChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="sales" stroke="#6366f1" fill="#6366f180" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
\`\`\``,
    },
    {
      name: "D3.js",
      slug: "d3-js",
      description: "The most powerful data visualization library. Full control over every pixel of your charts.",
      category: "Charts & Graphs",
      order: 45,
      website: "https://d3js.org",
      content: `# D3.js

## What is D3.js?
D3 (Data-Driven Documents) is the most powerful data visualization library. It gives you full control over every pixel — DOM manipulation, data binding, transitions, and scales.

## Why Use D3.js?

### The Problem It Solves
- Chart.js/Recharts don't cover complex visualizations
- Need force-directed graphs, treemaps, sunbursts
- Need full control over SVG/canvas rendering
- Need custom, unique visualizations

D3 is the foundation that other chart libraries build on.

### When to Use
- Complex/custom visualizations
- Data journalism
- Scientific visualizations
- When other chart libs can't do what you need
- Learning data visualization fundamentals

## Installation
\`\`\`bash
npm install d3
\`\`\`

## Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 500;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 40, left: 50 };

    svg.attr('width', width).attr('height', height);

    const x = d3.scaleBand()
      .domain(data.map(d => d.label))
      .range([margin.left, width - margin.right])
      .padding(0.1);

    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.value)!])
      .range([height - margin.bottom, margin.top]);

    svg.selectAll('rect')
      .data(data)
      .join('rect')
      .attr('x', d => x(d.label)!)
      .attr('y', d => y(d.value))
      .attr('width', x.bandwidth())
      .attr('height', d => height - margin.bottom - y(d.value))
      .attr('fill', '#6366f1');
  }, [data]);

  return <svg ref={svgRef} />;
}
\`\`\`

## D3 + React
- Use D3 for scales and calculations
- Use React for DOM rendering
- Best of both worlds`,
    },
    {
      name: "Leaflet",
      slug: "leaflet",
      description: "Open-source JavaScript library for interactive maps. Lightweight and mobile-friendly.",
      category: "Maps",
      order: 46,
      website: "https://leafletjs.com",
      content: `# Leaflet

## What is Leaflet?
Leaflet is a leading open-source JavaScript library for mobile-friendly interactive maps. It's lightweight, lightweight, and works on all platforms.

## Why Use Leaflet?

### The Problem It Solves
- Need interactive maps in your app
- Google Maps requires API key and has costs
- Need offline maps support

Leaflet is free, open-source, and lightweight.

### When to Use
- Store locators
- Real estate maps
- Delivery tracking
- Any app needing maps
- When you want free, open-source maps

## Installation
\`\`\`bash
npm install leaflet react-leaflet
\`\`\`

## Usage

\`\`\`tsx
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function Map() {
  return (
    <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: '400px' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      <Marker position={[51.505, -0.09]}>
        <Popup>You are here!</Popup>
      </Marker>
      <Circle center={[51.505, -0.09]} radius={500} color="#6366f1" />
    </MapContainer>
  );
}
\`\`\`

## Key Features
- **Tile Layers** — OpenStreetMap, Satellite, Terrain
- **Markers** — Custom icons and popups
- **GeoJSON** — render GeoJSON data
- **Heatmaps** — with plugins
- **Drawing** — with Leaflet.draw plugin
- **Offline** — with service workers`,
    },
    {
      name: "jsPDF",
      slug: "jspdf",
      description: "Generate PDF documents in the browser. Create invoices, reports, and more.",
      category: "PDF",
      order: 47,
      website: "https://github.com/parallax/jsPDF",
      content: `# jsPDF

## What is jsPDF?
jsPDF is a JavaScript library for generating PDF documents in the browser. It can create PDFs with text, images, charts, and more.

## Why Use jsPDF?

### The Problem It Solves
- Need to generate PDFs on the client-side
- Server-side PDF generation requires a backend
- Need to create invoices, reports, receipts

jsPDF generates PDFs entirely in the browser.

### When to Use
- Invoice generation
- Report generation
- Receipt printing
- Any client-side PDF generation

## Installation
\`\`\`bash
npm install jspdf
\`\`\`

## Usage

\`\`\`tsx
import jsPDF from 'jspdf';

function generatePDF() {
  const doc = new jsPDF();

  // Text
  doc.setFontSize(24);
  doc.text('Invoice', 20, 30);

  doc.setFontSize(12);
  doc.text('Date: 2024-01-15', 20, 45);
  doc.text('Customer: Alice', 20, 55);

  // Line
  doc.setDrawColor(100);
  doc.line(20, 60, 190, 60);

  // Table
  doc.text('Item', 20, 75);
  doc.text('Qty', 100, 75);
  doc.text('Price', 140, 75);

  doc.text('Widget', 20, 85);
  doc.text('2', 100, 85);
  doc.text('$10.00', 140, 85);

  // Save
  doc.save('invoice.pdf');
}

function PDFButton() {
  return <button onClick={generatePDF}>Download PDF</button>;
}
\`\`\``,
    },
    {
      name: "TipTap",
      slug: "tiptap",
      description: "Headless rich text editor. Build your own editor with a modular, extensible architecture.",
      category: "Rich Text",
      order: 48,
      website: "https://tiptap.dev",
      content: `# TipTap

## What is TipTap?
TipTap is a headless, editor-agnostic rich text editor. It's built on ProseMirror and gives you full control over the editing experience.

## Why Use TipTap?

### The Problem It Solves
- ContentEditable is broken and inconsistent
- Draft.js is complex and maintenance is declining
- Need a customizable, extensible editor

TipTap is modern, extensible, and headless.

### When to Use
- CMS content editing
- Blog post editors
- Comment systems
- Any app needing rich text editing

## Installation
\`\`\`bash
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder
\`\`\`

## Usage

\`\`\`tsx
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';

function Editor() {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start writing...' }),
    ],
    content: '<h1>Hello World</h1><p>This is a TipTap editor.</p>',
  });

  if (!editor) return null;

  return (
    <div>
      <div className="toolbar">
        <button onClick={() => editor.chain().focus().toggleBold().run()}>
          Bold
        </button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()}>
          Italic
        </button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          H2
        </button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
          List
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
\`\`\`

## Extensions
- Bold, Italic, Underline, Strike
- Headings, Lists, Blockquote
- Code, CodeBlock
- Link, Image, Video
- Table
- Mention
- Emoji
- SlashCommands`,
    },
    {
      name: "Slate",
      slug: "slate",
      description: "Completely customizable rich text editor framework. Build complex editors from scratch.",
      category: "Rich Text",
      order: 49,
      website: "https://www.slatejs.org",
      content: `# Slate

## What is Slate?
Slate is a completely customizable rich text editor framework. Unlike other editors, Slate lets you build exactly the editor you need.

## Why Use Slate?

### The Problem It Solves
- Other editors are opinionated about UI and features
- Need a deeply customizable editor
- Need collaborative editing support

Slate is a framework, not a finished editor — you build what you need.

### When to Use
- When you need full control over the editor
- Building a custom CMS editor
- Collaborative editing
- When other editors are too opinionated

## Installation
\`\`\`bash
npm install slate slate-react slate-history
\`\`\`

## Usage

\`\`\`tsx
import { useState } from 'react';
import { createEditor } from 'slate';
import { Slate, Editable, withReact } from 'slate-react';

const initialValue = [
  {
    type: 'paragraph',
    children: [{ text: 'A line of text in a paragraph.' }],
  },
];

function Editor() {
  const [editor] = useState(() => withReact(createEditor()));

  return (
    <Slate editor={editor} initialValue={initialValue}>
      <Editable
        placeholder="Start typing..."
        renderElement={(props) => {
          // Custom element rendering
        }}
        renderLeaf={(props) => {
          // Custom leaf rendering
        }}
      />
    </Slate>
  );
}
\`\`\`

## Key Concepts
- **Document Model** — tree of nodes (elements, text)
- **Marks** — bold, italic, code (leaf-level)
- **Elements** — paragraphs, headings, lists (block-level)
- **Commands** — insertText, toggleMark, etc.
- **Plugins** — withReact, withHistory, custom plugins`,
    },
    {
      name: "GrapesJS",
      slug: "grapesjs",
      description: "Open-source web builder framework. Drag-and-drop page builder for emails, landing pages, and templates.",
      category: "Page Builders",
      order: 50,
      website: "https://grapesjs.com",
      content: `# GrapesJS

## What is GrapesJS?
GrapesJS is an open-source, multi-purpose web builder framework. It's a visual drag-and-drop editor that generates clean HTML/CSS. Think of it as an embeddable Webflow or WordPress page builder.

## Why Use GrapesJS?

### The Problem It Solves
- Users need to build pages without writing code
- Email builders need visual editors
- CMS platforms need page builders
- Landing page tools need embeddable editors

GrapesJS gives you a full visual editor you can embed in your app.

### When to Use
- Email builders (Mailchimp-like)
- CMS page builders
- Landing page builders
- Template editors
- Website builders
- Any app where users need to create HTML/CSS visually

## Installation

### Core (Vanilla JS)
\`\`\`bash
npm install grapesjs
\`\`\`

### React Wrapper
\`\`\`bash
npm install @grapesjs/react grapesjs
\`\`\`

## React Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';

function PageBuilder() {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const editor = grapesjs.init({
      container: editorRef.current,
      fromElement: true,
      height: '600px',
      width: '100%',
      storageManager: false,
      plugins: [],
      panels: {
        defaults: [],
      },
    });

    // Add blocks
    editor.DomComponents.addType('my-component', {
      model: {
        defaults: {
          tagName: 'div',
          traits: ['id', 'class'],
        },
      },
    });

    return () => editor.destroy();
  }, []);

  return <div ref={editorRef} />;
}
\`\`\`

## React Wrapper Usage

\`\`\`tsx
import GrapesJS from '@grapesjs/react';

function PageBuilder() {
  return (
    <GrapesJS
      options={{
        height: '600px',
        fromElement: true,
        storageManager: false,
      }}
      onInit={(editor) => {
        console.log('Editor loaded');
      }}
    />
  );
}
\`\`\`

## Key Features
- **Drag & Drop** — visual page building
- **Block Manager** — pre-made blocks (headers, forms, etc.)
- **Style Manager** — CSS editing UI
- **Trait Manager** — component properties
- **Storage Manager** — save/load projects
- **Export HTML/CSS** — clean, production-ready code
- **Custom Blocks** — create your own components
- **Plugins** — extend functionality
- **Asset Manager** — image/file management`,
    },
    {
      name: "GSAP",
      slug: "gsap",
      description: "GreenSock Animation Platform. The most powerful JavaScript animation library for scroll, timeline, and complex animations.",
      category: "Scroll Animation",
      order: 51,
      website: "https://gsap.com",
      content: `# GSAP

## What is GSAP?
GSAP (GreenSock Animation Platform) is the most powerful JavaScript animation library. It handles scroll animations, timelines, complex sequences, and more. It's the industry standard for high-performance animations.

## Why Use GSAP?

### The Problem It Solves
- CSS animations are limited (no scroll triggers, no complex timelines)
- Framer Motion doesn't cover all scroll animation cases
- Need buttery smooth, performant animations

GSAP is the most performant and feature-rich animation library.

### When to Use
- Scroll-triggered animations
- Complex animation sequences
- Text/element splitting animations
- Parallax effects
- When performance is critical
- Professional/large-scale projects

## Installation
\`\`\`bash
npm install gsap
\`\`\`

## Basic Animation

\`\`\`tsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

function AnimatedBox() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(boxRef.current, {
      x: 200,
      rotation: 360,
      duration: 1,
      ease: 'power2.out',
    });
  }, []);

  return <div ref={boxRef} className="w-16 h-16 bg-indigo-500" />;
}
\`\`\`

## ScrollTrigger

\`\`\`tsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      },
      x: -200,
      opacity: 0,
      rotation: -45,
    });
  }, []);

  return <div ref={sectionRef}>Scroll to animate me</div>;
}
\`\`\`

## Timeline

\`\`\`tsx
useEffect(() => {
  const tl = gsap.timeline();
  tl.from('.title', { y: 50, opacity: 0, duration: 0.5 })
    .from('.subtitle', { y: 30, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.button', { scale: 0, opacity: 0, duration: 0.3 }, '-=0.2');
}, []);
\`\`\`

## Text Animations

\`\`\`tsx
import { SplitText } from 'gsap/SplitText';

useEffect(() => {
  const split = new SplitText('.heading', { type: 'chars,words' });
  gsap.from(split.chars, {
    y: 50,
    opacity: 0,
    duration: 0.5,
    stagger: 0.05,
  });
}, []);
\`\`\``,
    },
    {
      name: "Lenis",
      slug: "lenis",
      description: "Smooth scroll library. Buttery smooth scrolling with momentum and lerp-based scrolling.",
      category: "Scroll Animation",
      order: 52,
      website: "https://lenis.darkroom.engineering",
      content: `# Lenis

## What is Lenis?
Lenis is a smooth scroll library that makes scrolling buttery smooth. It provides momentum-based scrolling with lerp (linear interpolation) for a premium feel.

## Why Use Lenis?

### The Problem It Solves
- Default browser scrolling feels janky
- Need smooth, momentum-based scrolling
- Want scroll-linked animations
- Need to sync scroll with GSAP

Lenis gives you that premium smooth scroll feel.

### When to Use
- Portfolio websites
- Landing pages
- When you want smooth, premium scrolling
- With GSAP ScrollTrigger for scroll animations

## Installation
\`\`\`bash
npm install lenis
\`\`\`

## Basic Usage

\`\`\`tsx
import { useEffect } from 'react';
import Lenis from 'lenis';

function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
\`\`\`

## With GSAP

\`\`\`tsx
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  const lenis = new Lenis();

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return () => lenis.destroy();
}, []);
\`\`\`

## Key Features
- **Momentum** — smooth, inertial scrolling
- **Lerp** — linear interpolation for smoothness
- **Duration** — configurable scroll duration
- **Easing** — custom easing functions
- **Overflow** — handle content overflow
- **GSAP Integration** — works with ScrollTrigger
- **Lightweight** — ~5KB gzipped`,
    },
    {
      name: "AOS",
      slug: "aos",
      description: "Animate On Scroll library. Simple scroll animations with no dependencies.",
      category: "Scroll Animation",
      order: 53,
      website: "https://michalsnik.github.io/aos",
      content: `# AOS

## What is AOS?
AOS (Animate On Scroll) is a simple library for scroll animations. It lets you animate elements as they scroll into view with zero configuration.

## Why Use AOS?

### The Problem It Solves
- Need simple scroll animations without complex setup
- Don't need GSAP's full power
- Want a lightweight, easy solution

AOS is the simplest way to add scroll animations.

### When to Use
- Simple scroll-in animations
- When you want minimal setup
- When GSAP is overkill
- Quick prototypes

## Installation
\`\`\`bash
npm install aos
\`\`\`

## Setup

\`\`\`tsx
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return <div>...</div>;
}
\`\`\`

## Usage

\`\`\`tsx
// Fade in from bottom
<div data-aos="fade-up">Content</div>

// Fade in from left
<div data-aos="fade-right">Content</div>

// Zoom in
<div data-aos="zoom-in">Content</div>

// Flip
<div data-aos="flip-up">Content</div>

// With delay
<div data-aos="fade-up" data-aos-delay="200">Content</div>

// With duration
<div data-aos="fade-up" data-aos-duration="1000">Content</div>
\`\`\`

## Available Animations
- fade, fade-up, fade-down, fade-left, fade-right
- flip-up, flip-down, flip-left, flip-right
- zoom-in, zoom-out
- slide-up, slide-down, slide-left, slide-right

## Pros/Cons
- **Pros**: Simple, no dependencies, easy to use
- **Cons**: Limited customization, no complex animations, no scroll-linked animations`,
    },
    {
      name: "Locomotive Scroll",
      slug: "locomotive-scroll",
      description: "Smooth scroll library with parallax effects. Premium feel for portfolio and landing pages.",
      category: "Scroll Animation",
      order: 54,
      website: "https://locomotivemtl.github.io/locomotive-scroll",
      content: `# Locomotive Scroll

## What is Locomotive Scroll?
Locomotive Scroll is a smooth scroll library that adds a premium feel to websites. It supports parallax effects, smooth scrolling, and scroll-linked animations.

## Why Use Locomotive Scroll?

### The Problem It Solves
- Need smooth, premium scrolling
- Need parallax effects
- Want scroll-linked animations

**Note:** Locomotive Scroll is no longer actively maintained. Consider **Lenis** for new projects.

### When to Use
- Portfolio websites
- Landing pages with parallax
- When you need smooth scrolling with parallax
- Legacy projects already using it

## Installation
\`\`\`bash
npm install locomotive-scroll
\`\`\`

## Usage

\`\`\`tsx
import { useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

function SmoothPage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      multiplier: 1,
    });

    return () => scroll.destroy();
  }, []);

  return (
    <div ref={scrollRef} data-scroll-container>
      <section data-scroll-section>
        <div data-scroll data-scroll-speed="-2">
          Parallax element
        </div>
      </section>
    </div>
  );
}
\`\`\`

## Key Features
- **Smooth Scrolling** — momentum-based
- **Parallax** — data-scroll-speed attribute
- **Scroll Sections** — data-scroll-section
- **Fixed Elements** — data-scroll-fixed
- **Callbacks** — onScroll, onCall

## Locomotive Scroll vs Lenis vs GSAP

| Feature | Locomotive | Lenis | GSAP ScrollTrigger |
|---------|-----------|-------|-------------------|
| Status | Deprecated | Active | Active |
| Smooth Scroll | Yes | Yes | No (animation only) |
| Parallax | Yes | No | Yes |
| Scroll Animations | No | No | Yes |
| Bundle Size | 40KB | 5KB | 25KB |`,
    },
  ],
};

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Language.deleteMany({});
    await Note.deleteMany({});
    await Project.deleteMany({});
    await Library.deleteMany({});
    console.log("Cleared existing data");

    // Seed languages
    const createdLanguages = await Language.insertMany(languages);
    console.log(`Seeded ${createdLanguages.length} languages`);

    // Seed notes
    let totalNotes = 0;
    for (const lang of createdLanguages) {
      const langNotes = notes[lang.slug];
      if (langNotes) {
        const inserted = await Note.insertMany(
          langNotes.map((n) => ({ ...n, language: lang._id }))
        );
        totalNotes += inserted.length;
      }
    }
    console.log(`Seeded ${totalNotes} notes`);

    // Seed projects
    let totalProjects = 0;
    for (const lang of createdLanguages) {
      const langProjects = projects[lang.slug];
      if (langProjects) {
        const inserted = await Project.insertMany(
          langProjects.map((p) => ({ ...p, language: lang._id }))
        );
        totalProjects += inserted.length;
      }
    }
    console.log(`Seeded ${totalProjects} projects`);

    // Seed libraries
    let totalLibraries = 0;
    for (const lang of createdLanguages) {
      const langLibraries = libraries[lang.slug];
      if (langLibraries) {
        const inserted = await Library.insertMany(
          langLibraries.map((l) => ({ ...l, language: lang._id }))
        );
        totalLibraries += inserted.length;
      }
    }
    console.log(`Seeded ${totalLibraries} libraries`);

    console.log("Seeding complete!");
  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seed();
