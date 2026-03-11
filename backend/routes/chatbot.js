const express = require('express');
const router = express.Router();

// Simple rule-based + pattern-matching chatbot for programming questions
const responses = [
  {
    keywords: ['python', 'loop', 'for', 'while', 'iterate'],
    reply: `**Python Loops** 🐍

Python has two main loop types:

**1. for loop** — iterates over a sequence:
\`\`\`python
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
\`\`\`

**2. while loop** — runs while condition is True:
\`\`\`python
count = 0
while count < 3:
    print(count)
    count += 1
\`\`\`

**Tip:** Use \`break\` to exit early, \`continue\` to skip an iteration, and \`range(start, stop, step)\` to control the sequence.`
  },
  {
    keywords: ['python', 'list', 'array', 'collection'],
    reply: `**Python Lists** 📋

A list is an ordered, mutable collection of items:

\`\`\`python
# Creating lists
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, 3.14]

# Common operations
fruits.append("mango")      # Add to end
fruits.insert(0, "kiwi")    # Insert at index
fruits.remove("banana")     # Remove by value
popped = fruits.pop()       # Remove last

# Slicing
print(fruits[1:3])          # Elements 1-2

# List comprehension
squares = [x**2 for x in range(5)]
print(squares)  # [0, 1, 4, 9, 16]
\`\`\``
  },
  {
    keywords: ['java', 'class', 'object', 'oop', 'inheritance'],
    reply: `**Java Classes & OOP** ☕

Java is fully object-oriented. Here's how classes work:

\`\`\`java
public class Animal {
    private String name;    // field
    
    // Constructor
    public Animal(String name) {
        this.name = name;
    }
    
    // Method
    public String speak() {
        return name + " says hello!";
    }
}

// Inheritance
public class Dog extends Animal {
    public Dog(String name) {
        super(name);  // call parent constructor
    }
    
    @Override
    public String speak() {
        return super.speak() + " Woof!";
    }
}

// Usage
Dog d = new Dog("Rex");
System.out.println(d.speak());
\`\`\`

Key concepts: **encapsulation** (private fields), **inheritance** (extends), **polymorphism** (@Override).`
  },
  {
    keywords: ['c', 'pointer', 'memory', 'malloc', 'address'],
    reply: `**C Pointers** ⚙️

A pointer stores the memory address of another variable:

\`\`\`c
#include <stdio.h>

int main() {
    int x = 42;
    int *ptr = &x;   // ptr holds address of x
    
    printf("Value: %d\\n", x);          // 42
    printf("Address: %p\\n", &x);        // memory address
    printf("Via pointer: %d\\n", *ptr);  // 42
    
    *ptr = 100;    // change x through pointer
    printf("New x: %d\\n", x);           // 100
    
    return 0;
}
\`\`\`

**Key operators:**
- \`&\` — get address of variable
- \`*\` — dereference (get value at address)

**Dynamic memory:**
\`\`\`c
int *arr = malloc(5 * sizeof(int));
// ... use arr ...
free(arr);  // always free!
\`\`\``
  },
  {
    keywords: ['javascript', 'js', 'arrow', 'function', 'callback', 'async', 'promise'],
    reply: `**JavaScript Functions** ⚡

JavaScript has several ways to define functions:

\`\`\`javascript
// Function declaration (hoisted)
function greet(name) {
    return \`Hello, \${name}!\`;
}

// Arrow function (modern, concise)
const add = (a, b) => a + b;

// Default parameters
const power = (base, exp = 2) => base ** exp;

// Higher-order functions
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
const evens = nums.filter(n => n % 2 === 0);
const sum = nums.reduce((acc, n) => acc + n, 0);

// Async/Await
async function fetchUser(id) {
    const res = await fetch(\`/api/users/\${id}\`);
    const user = await res.json();
    return user;
}
\`\`\``
  },
  {
    keywords: ['cpp', 'c++', 'template', 'stl', 'vector', 'map'],
    reply: `**C++ STL** 🚀

The Standard Template Library provides powerful data structures:

\`\`\`cpp
#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
using namespace std;

int main() {
    // Vector (dynamic array)
    vector<int> nums = {5, 2, 8, 1, 9};
    sort(nums.begin(), nums.end());
    
    for (auto n : nums) cout << n << " ";
    cout << endl;  // 1 2 5 8 9
    
    // Map (sorted key-value pairs)
    map<string, int> scores;
    scores["Alice"] = 95;
    scores["Bob"] = 87;
    
    for (auto& [name, score] : scores) {
        cout << name << ": " << score << endl;
    }
    
    return 0;
}
\`\`\``
  },
  {
    keywords: ['difference', 'c', 'c++', 'compare', 'vs'],
    reply: `**C vs C++** — Key Differences ⚙️🚀

| Feature | C | C++ |
|---------|---|-----|
| Paradigm | Procedural | Multi-paradigm (OOP + Procedural) |
| Classes | ❌ No | ✅ Yes |
| Inheritance | ❌ No | ✅ Yes |
| Function overloading | ❌ No | ✅ Yes |
| Templates | ❌ No | ✅ Yes |
| STL | ❌ No | ✅ Yes (vector, map...) |
| Exception handling | ❌ No | ✅ Try/catch |
| Output | printf() | cout |
| String type | char array | std::string |

**C** is simpler, lower-level, used for OS/embedded systems.
**C++** extends C with OOP, making it more powerful for complex software, games, and high-performance apps.`
  },
  {
    keywords: ['what is', 'explain', 'recursion', 'recursive'],
    reply: `**Recursion** 🔄

Recursion is when a function calls itself to solve a smaller version of the same problem.

Every recursive function needs:
1. **Base case** — condition to stop recursion
2. **Recursive case** — function calling itself

**Example — Factorial:**
\`\`\`python
def factorial(n):
    if n <= 1:      # base case
        return 1
    return n * factorial(n - 1)  # recursive case

print(factorial(5))  # 120
# 5 × 4 × 3 × 2 × 1 = 120
\`\`\`

**Example — Fibonacci:**
\`\`\`python
def fib(n):
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

print([fib(i) for i in range(8)])
# [0, 1, 1, 2, 3, 5, 8, 13]
\`\`\`

⚠️ Always ensure your base case is reachable, or you'll get a stack overflow!`
  },
  {
    keywords: ['variable', 'declare', 'data type', 'type'],
    reply: `**Variables & Data Types** across languages:

**Python** (dynamic typing):
\`\`\`python
name = "Alice"    # str
age = 25          # int
pi = 3.14         # float
active = True     # bool
\`\`\`

**JavaScript** (dynamic typing):
\`\`\`javascript
let name = "Alice";
const age = 25;
let pi = 3.14;
let active = true;
\`\`\`

**Java** (static typing):
\`\`\`java
String name = "Alice";
int age = 25;
double pi = 3.14;
boolean active = true;
\`\`\`

**C** (static typing):
\`\`\`c
char name[] = "Alice";
int age = 25;
double pi = 3.14;
int active = 1;  // no bool in old C
\`\`\``
  },
  {
    keywords: ['function', 'method', 'define', 'return'],
    reply: `**Functions across Languages** 📦

**Python:**
\`\`\`python
def add(a, b=0):
    return a + b
\`\`\`

**JavaScript:**
\`\`\`javascript
// Arrow function
const add = (a, b = 0) => a + b;

// Declaration
function add(a, b = 0) {
    return a + b;
}
\`\`\`

**Java:**
\`\`\`java
public static int add(int a, int b) {
    return a + b;
}
\`\`\`

**C:**
\`\`\`c
int add(int a, int b) {
    return a + b;
}
\`\`\`

All functions/methods: accept input → process → return output. The key difference is **static vs dynamic typing** for parameter types.`
  },
];

const defaultReply = (message) => {
  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    return `👋 Hello! I'm your Programming Assistant at CodeAtlas!

I can help you with:
• **Python** — syntax, loops, functions, OOP, file handling
• **JavaScript** — DOM, async/await, arrow functions, closures
• **Java** — classes, inheritance, collections, threading
• **C** — pointers, memory, structs, file I/O
• **C++** — templates, STL, smart pointers, OOP

Try asking something like:
- "Explain Python loops"
- "What is the difference between C and C++?"
- "How do Java classes work?"`;
  }

  if (lowerMsg.includes('thank')) {
    return `You're welcome! 😊 Keep learning and coding! 

Remember: the best way to learn programming is to practice every day. Use the code editors in each topic to experiment with what you've learned!`;
  }

  return `I understand you're asking about: **"${message}"**

I can help you with programming questions related to:

🐍 **Python** — variables, loops, functions, OOP, file handling
⚡ **JavaScript** — functions, async, DOM, closures
☕ **Java** — classes, generics, collections, interfaces
⚙️ **C** — pointers, memory management, structs
🚀 **C++** — OOP, templates, STL, smart pointers

Try asking more specifically, like:
- "Explain Python list comprehensions"
- "How do pointers work in C?"
- "What is async/await in JavaScript?"

You can also explore topics directly in the Languages section of CodeAtlas!`;
};

router.post('/', (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const lowerMsg = message.toLowerCase();

  // Find matching response
  const matched = responses.find(r =>
    r.keywords.some(kw => lowerMsg.includes(kw))
  );

  const reply = matched ? matched.reply : defaultReply(message);

  // Simulate slight delay for realism
  setTimeout(() => {
    res.json({ reply, timestamp: new Date().toISOString() });
  }, 300);
});

module.exports = router;
