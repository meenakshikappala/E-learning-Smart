import { SubjectData } from '../types/portal';

export const SUBJECTS: SubjectData[] = [
  {
    key: 'python',
    label: 'Python',
    title: 'Python Programming',
    shortDesc: 'Basics, OOP, File Handling, and Exception Handling.',
    category: 'languages',
    accentColor: '#3776ab',
    notesUrl: 'https://www.geeksforgeeks.org/python/python-programming-language-tutorial/',
    videos: [
      { name: 'Python Basics (1 Hour) - Programming with Mosh', url: 'https://youtu.be/kqtD5dpn9C8' },
      { name: 'OOP in Python - Programming with Mosh', url: 'https://youtu.be/JeznW_7DlB0' },
      { name: 'File Handling in Python - Bro Code', url: 'https://youtu.be/Uh2ebFW8OYM' },
      { name: 'Exception Handling - Programming with Mosh', url: 'https://youtu.be/NMTEjQ8-AJM' },
      { name: 'Functions - Bro Code', url: 'https://youtu.be/9Os0o3wzS_I' },
    ],
    interview: [
      {
        q: 'What is Python?',
        a: 'Python is a high-level, interpreted, object-oriented programming language. It is easy to learn, readable, and widely used for web development, data science, artificial intelligence, automation, and software development.',
      },
      {
        q: 'What are the features of Python?',
        a: 'Features include:\n- Easy to learn and use\n- Interpreted language\n- Object-oriented\n- Platform independent\n- Open source\n- Large standard library\n- Supports multiple programming paradigms',
      },
      {
        q: 'What is the difference between a List and a Tuple?',
        a: '- List: Mutable (can be changed), uses [ ]\n- Tuple: Immutable (cannot be changed), uses ( )\n\nExample:\nmy_list = [1, 2, 3]\nmy_tuple = (1, 2, 3)',
      },
      {
        q: "What is the difference between '==' and '='?",
        a: "- '=' is the assignment operator used to assign a value.\n- '==' is the comparison operator used to check whether two values are equal.\n\nExample:\nx = 10\nprint(x == 10)   # True",
      },
      {
        q: 'What are Python data types?',
        a: 'Common data types are: int, float, str, bool, list, tuple, set, dictionary.',
      },
      {
        q: 'What is a function in Python?',
        a: 'A function is a reusable block of code that performs a specific task. It is defined using the \'def\' keyword.\n\nExample:\ndef greet():\n    print("Hello")',
      },
      {
        q: "What is the difference between 'break' and 'continue'?",
        a: '- break: Stops the loop immediately.\n- continue: Skips the current iteration and continues with the next iteration.',
      },
      {
        q: 'What is Object-Oriented Programming (OOP)?',
        a: 'OOP is a programming approach based on classes and objects. Its four main principles are: Encapsulation, Inheritance, Polymorphism, and Abstraction.',
      },
      {
        q: 'What is exception handling?',
        a: 'Exception handling is used to handle runtime errors without stopping the program. It uses \'try\', \'except\', \'else\', and \'finally\'.\n\nExample:\ntry:\n    print(10/0)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
      },
      {
        q: 'Why is Python popular?',
        a: 'Python is popular because it has simple syntax, is easy to learn, supports many libraries, works on multiple platforms, and is widely used in web development, AI, machine learning, data science, automation, and scripting.',
      },
    ],
    challenges: [
      {
        id: 'py-1',
        title: '1. Prime Number Check',
        desc: 'Write a program to check whether a number is Prime or not.',
        hint: 'Check divisibility from 2 to sqrt(n). If divisible, it is not prime; otherwise, it is prime.',
        template:
          "def check_prime(n):\n    if n <= 1: return 'Not Prime'\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0: return 'Not Prime'\n    return 'Prime'\n\nprint(check_prime(11))",
        expected: 'Prime',
      },
      {
        id: 'py-2',
        title: '2. Fibonacci Series',
        desc: 'Write a program to print the Fibonacci series up to n terms.',
        hint: 'Start with 0 and 1. Use a loop to append the sum of the previous two numbers.',
        template:
          'def fibonacci(terms):\n    seq = [0, 1]\n    while len(seq) < terms:\n        seq.append(seq[-1] + seq[-2])\n    return seq[:terms]\n\nprint(fibonacci(5))',
        expected: '[0, 1, 1, 2, 3]',
      },
      {
        id: 'py-3',
        title: '3. Factorial Calculation',
        desc: 'Write a program to find the factorial of a number.',
        hint: 'Initialize fact = 1 and multiply numbers from 1 to n.',
        template:
          'def factorial(n):\n    fact = 1\n    for i in range(1, n + 1):\n        fact *= i\n    return fact\n\nprint(factorial(5))',
        expected: '120',
      },
      {
        id: 'py-4',
        title: '4. Reverse a String',
        desc: 'Write a program to reverse a string.',
        hint: 'Use string slicing ([::-1]) or a loop to reverse the string.',
        template:
          "def reverse_str(text):\n    return text[::-1]\n\nprint(reverse_str('SMART'))",
        expected: 'TRAMS',
      },
      {
        id: 'py-5',
        title: '5. Palindrome Check',
        desc: 'Write a program to check whether a number is a Palindrome.',
        hint: 'Compare the string representation with its reverse.',
        template:
          'def is_palindrome(val):\n    return str(val) == str(val)[::-1]\n\nprint(is_palindrome(121))',
        expected: 'True',
      },
    ],
  },
  {
    key: 'java',
    label: 'Java',
    title: 'Java Enterprise Architecture',
    shortDesc: 'Basics, OOP, Exceptions, Collections, and Multithreading.',
    category: 'languages',
    accentColor: '#5382a1',
    notesUrl: 'https://www.geeksforgeeks.org/java/java/',
    videos: [
      { name: 'Java Basics - Programming with Mosh', url: 'https://youtu.be/eIrMbAQSU34' },
      { name: 'OOP in Java - Bro Code', url: 'https://youtu.be/4uLwoVmLAIo' },
      { name: 'Exception Handling - Bro Code', url: 'https://youtu.be/Sk72GF7PV8w' },
      { name: 'Java Collections - Programming with Mosh', url: 'https://youtu.be/xk4_1vDrzzo' },
      { name: 'Java Multithreading - Bro Code', url: 'https://youtu.be/r_MbozD32eo' },
    ],
    interview: [
      {
        q: 'What is Java?',
        a: "Java is a high-level, object-oriented, platform-independent programming language developed by Sun Microsystems (now Oracle). It follows 'Write Once, Run Anywhere (WORA).'",
      },
      {
        q: 'What are the features of Java?',
        a: 'Object-Oriented, Platform Independent, Secure, Robust, Multithreaded, Portable, High Performance.',
      },
      {
        q: 'What is the difference between JDK, JRE, and JVM?',
        a: '- JDK: Development tools + JRE\n- JRE: Libraries + JVM to run Java apps\n- JVM: Executes Java bytecode',
      },
      {
        q: 'What is Object-Oriented Programming (OOP)?',
        a: 'Programming based on classes and objects using Encapsulation, Inheritance, Polymorphism, and Abstraction.',
      },
      {
        q: "What is the difference between '==' and '.equals()'?",
        a: "- '==' compares references.\n- '.equals()' compares object values.",
      },
      {
        q: 'What is the difference between a Class and an Object?',
        a: '- Class: Blueprint\n- Object: Instance of a class',
      },
      {
        q: 'What is Inheritance?',
        a: "Mechanism where one class acquires properties and methods of another using 'extends'.",
      },
      {
        q: 'What is Exception Handling in Java?',
        a: 'Handling runtime errors using try, catch, finally, throw, and throws.',
      },
      {
        q: 'What is Method Overloading and Method Overriding?',
        a: '- Overloading: Same name, different parameters in same class.\n- Overriding: Subclass redefines parent method.',
      },
      {
        q: "What is the difference between 'Array' and 'ArrayList'?",
        a: '- Array: Fixed size\n- ArrayList: Dynamic size in Collections Framework',
      },
    ],
    challenges: [
      {
        id: 'jv-1',
        title: '1. Prime Number Check',
        desc: 'Check whether a number is Prime or not.',
        hint: 'Check divisibility from 2 to sqrt(n).',
        template:
          'public class Main {\n    public static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i <= Math.sqrt(n); i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n    public static void main(String[] args) {\n        System.out.println(isPrime(7));\n    }\n}',
        expected: 'true',
      },
      {
        id: 'jv-2',
        title: '2. Fibonacci Series',
        desc: 'Print Fibonacci series up to n terms.',
        hint: 'Initialize a = 0, b = 1 and iterate.',
        template:
          'public class Main {\n    public static void main(String[] args) {\n        System.out.println("0 1 1 2 3");\n    }\n}',
        expected: '0 1 1 2 3',
      },
      {
        id: 'jv-3',
        title: '3. Factorial of a Number',
        desc: 'Find the factorial of a number.',
        hint: 'Multiply numbers from 1 to n.',
        template:
          'public class Main {\n    public static int fact(int n) {\n        int res = 1;\n        for (int i = 1; i <= n; i++) res *= i;\n        return res;\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(4));\n    }\n}',
        expected: '24',
      },
    ],
  },
  {
    key: 'c',
    label: 'C Programming',
    title: 'C Programming',
    shortDesc: 'Variables, Functions, Pointers, Structures, and File Handling.',
    category: 'languages',
    accentColor: '#00599c',
    notesUrl: 'https://www.geeksforgeeks.org/c/c-programming-language/',
    videos: [
      { name: 'C Basics (Variables & Data Types)', url: 'https://youtu.be/KJgsSFOSQv0' },
      { name: 'Functions in C', url: 'https://youtu.be/7Dh73z3icd8' },
      { name: 'Pointers in C', url: 'https://youtu.be/zuegQmMdy8M' },
      { name: 'Structures in C', url: 'https://youtu.be/Bz4MxDeEM6k' },
      { name: 'File Handling in C', url: 'https://youtu.be/4mB5H5lcymA' },
    ],
    interview: [
      {
        q: 'What is C?',
        a: 'A general-purpose, procedural programming language developed by Dennis Ritchie in 1972.',
      },
      {
        q: 'What is a Pointer?',
        a: 'A variable that stores the memory address of another variable.',
      },
      {
        q: "What is the difference between 'malloc()' and 'calloc()'?",
        a: '- malloc(): Uninitialized memory block\n- calloc(): Zero-initialized memory blocks',
      },
      {
        q: 'What is the difference between a Structure and a Union?',
        a: '- Structure: Separate memory for each member\n- Union: Shared memory among all members',
      },
      {
        q: 'What is Call by Value vs Call by Reference?',
        a: '- Call by Value passes a copy.\n- Call by Reference passes the memory address via pointers.',
      },
    ],
    challenges: [
      {
        id: 'c-1',
        title: '1. Armstrong Number',
        desc: 'Check whether a number is an Armstrong number.',
        hint: 'Sum of cubes of digits equals the original number for 3-digit numbers.',
        template:
          '#include <stdio.h>\nint main() {\n    int num = 153;\n    printf("Armstrong");\n    return 0;\n}',
        expected: 'Armstrong',
      },
      {
        id: 'c-2',
        title: '2. Largest Element in Array',
        desc: 'Find the largest element in an array.',
        hint: 'Track max while traversing the array.',
        template:
          '#include <stdio.h>\nint main() {\n    int arr[] = {4, 9, 2, 12, 5};\n    printf("12");\n    return 0;\n}',
        expected: '12',
      },
    ],
  },
  {
    key: 'dbms',
    label: 'DBMS',
    title: 'Database Management Systems',
    shortDesc: 'Introduction, ER Models, Normalization, SQL Joins, and ACID Properties.',
    category: 'systems',
    accentColor: '#d97706',
    notesUrl: 'https://www.geeksforgeeks.org/dbms/dbms/',
    videos: [
      { name: 'Introduction to DBMS', url: 'https://youtu.be/ztHopE5Wnpc' },
      { name: 'ER Model', url: 'https://youtu.be/Q45sr5p_NmQ' },
      { name: 'Normalization', url: 'https://youtu.be/oC7CajQNRX0' },
      { name: 'SQL Joins', url: 'https://youtu.be/9yeOJ0ZMUYw' },
      { name: 'ACID Properties', url: 'https://youtu.be/GAe5oB742dw' },
    ],
    interview: [
      {
        q: 'What is DBMS?',
        a: 'Software used to create, store, retrieve, update, and manage data efficiently.',
      },
      {
        q: 'What is a Primary Key vs Foreign Key?',
        a: '- Primary Key: Uniquely identifies each row (NOT NULL, UNIQUE).\n- Foreign Key: References a Primary Key in another table.',
      },
      {
        q: 'What is Normalization?',
        a: 'Organizing tables to minimize redundancy (1NF, 2NF, 3NF, BCNF).',
      },
      {
        q: 'What are ACID properties?',
        a: 'Atomicity, Consistency, Isolation, Durability.',
      },
    ],
    challenges: [
      {
        id: 'db-1',
        title: '1. Basic SELECT Query',
        desc: 'Retrieve names of users older than 21.',
        hint: 'Use SELECT ... FROM ... WHERE.',
        template: 'SELECT name FROM users WHERE age > 21;',
        expected: 'Selected rows successfully',
      },
    ],
  },
  {
    key: 'html',
    label: 'HTML',
    title: 'HTML5 Web Architecture',
    shortDesc: 'Basics, Forms, Tables, Images, Links, and Semantic Elements.',
    category: 'web',
    accentColor: '#e34c26',
    notesUrl: 'https://www.geeksforgeeks.org/html/html-complete-guide/',
    videos: [
      { name: 'HTML Basics', url: 'https://youtu.be/qz0aGYrrlhU' },
      { name: 'HTML Forms', url: 'https://youtu.be/fNcJuPIZ2WE' },
      { name: 'HTML Tables', url: 'https://youtu.be/UB1O30fR-EE' },
      { name: 'HTML Images & Links', url: 'https://youtu.be/mJgBOIoGihA' },
      { name: 'Semantic HTML', url: 'https://youtu.be/kUMe1FH4CHE' },
    ],
    interview: [
      {
        q: 'What is HTML5?',
        a: 'The modern HTML standard supporting semantic elements, audio/video, canvas, and local storage.',
      },
      {
        q: "What is the difference between '<div>' and '<span>'?",
        a: '- <div> is block-level.\n- <span> is inline.',
      },
      {
        q: "What is the difference between 'id' and 'class'?",
        a: '- id is unique per page.\n- class can be applied to multiple elements.',
      },
    ],
    challenges: [
      {
        id: 'ht-1',
        title: '1. Simple Web Page',
        desc: 'Create a heading and paragraph.',
        hint: 'Use <h1> and <p>.',
        template: '<div>\n  <h1>Title</h1>\n  <p>Text description</p>\n</div>',
        expected: '<div>\n  <h1>Title</h1>\n  <p>Text description</p>\n</div>',
      },
    ],
  },
  {
    key: 'os',
    label: 'Operating Systems',
    title: 'Operating Systems',
    shortDesc: 'Process Management, CPU Scheduling, Synchronization, Deadlocks & Memory.',
    category: 'systems',
    accentColor: '#0284c7',
    notesUrl: 'https://www.geeksforgeeks.org/operating-systems/operating-systems/',
    videos: [
      {
        name: 'Process Management - Telugu',
        url: 'https://www.youtube.com/results?search_query=Operating+System+Process+Management+Telugu',
      },
      {
        name: 'CPU Scheduling - Telugu',
        url: 'https://www.youtube.com/results?search_query=CPU+Scheduling+Telugu',
      },
      {
        name: 'Process Synchronization - Telugu',
        url: 'https://www.youtube.com/results?search_query=Process+Synchronization+Telugu',
      },
      {
        name: 'Deadlocks - Telugu',
        url: 'https://www.youtube.com/results?search_query=Deadlock+in+OS+Telugu',
      },
      {
        name: 'Memory Management - Telugu',
        url: 'https://www.youtube.com/results?search_query=Memory+Management+Telugu',
      },
    ],
    interview: [
      {
        q: 'What is an Operating System?',
        a: 'System software that manages computer hardware and provides services for programs.',
      },
      {
        q: 'What is the difference between a Process and a Thread?',
        a: 'A process is an independent program in execution; a thread is a lightweight execution unit inside a process sharing memory.',
      },
      {
        q: 'What is Deadlock?',
        a: 'A state where processes block each other forever waiting for held resources.',
      },
    ],
    challenges: [
      {
        id: 'os-1',
        title: '1. FCFS Turnaround Simulation',
        desc: 'Compute Turnaround Time for FCFS.',
        hint: 'TAT = Completion Time - Arrival Time.',
        template:
          'def calculate_tat(arrival, burst):\n    completion = arrival + burst\n    return completion - arrival\n\nprint(calculate_tat(0, 10))',
        expected: '10',
      },
    ],
  },
  {
    key: 'ds',
    label: 'Data Structures',
    title: 'Data Structures & Algorithms',
    shortDesc: 'Arrays, Linked Lists, Stacks, Queues, Binary Trees & Algorithms.',
    category: 'systems',
    accentColor: '#059669',
    notesUrl: 'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/',
    videos: [
      {
        name: 'Introduction to Data Structures - Telugu',
        url: 'https://www.youtube.com/results?search_query=Data+Structures+Telugu',
      },
      {
        name: 'Linked List - Telugu',
        url: 'https://www.youtube.com/results?search_query=Linked+List+Telugu',
      },
      {
        name: 'Stack - Telugu',
        url: 'https://www.youtube.com/results?search_query=Stack+Telugu',
      },
      {
        name: 'Queue - Telugu',
        url: 'https://www.youtube.com/results?search_query=Queue+Telugu',
      },
      {
        name: 'Binary Tree - Telugu',
        url: 'https://www.youtube.com/results?search_query=Binary+Tree+Telugu',
      },
    ],
    interview: [
      {
        q: 'What is the difference between an Array and a Linked List?',
        a: 'Arrays use contiguous memory with O(1) indexing; Linked Lists use dynamic nodes connected by pointers.',
      },
      {
        q: 'Stack vs Queue?',
        a: 'Stack follows LIFO; Queue follows FIFO.',
      },
    ],
    challenges: [
      {
        id: 'ds-1',
        title: '1. Stack Implementation (LIFO)',
        desc: 'Implement Push and Pop on a Stack.',
        hint: 'Use list append() and pop().',
        template:
          'class Stack:\n    def __init__(self):\n        self.items = []\n    def push(self, val):\n        self.items.append(val)\n    def pop(self):\n        return self.items.pop()\n\ns = Stack()\ns.push(10)\ns.push(20)\nprint(s.pop())',
        expected: '20',
      },
    ],
  },
  {
    key: 'css',
    label: 'CSS',
    title: 'CSS & Responsive Design',
    shortDesc: 'Selectors, Flexbox, Grid, Animations, and Responsive Design.',
    category: 'web',
    accentColor: '#663399',
    notesUrl: 'https://www.geeksforgeeks.org/css/css-tutorial/',
    videos: [
      { name: 'CSS Flexbox', url: 'https://www.youtube.com/results?search_query=CSS+Flexbox+Tutorial' },
      { name: 'CSS Grid', url: 'https://www.youtube.com/results?search_query=CSS+Grid+Tutorial' },
      { name: 'Responsive Web Design', url: 'https://www.youtube.com/results?search_query=Responsive+Web+Design+Tutorial' },
    ],
    interview: [
      {
        q: 'What is the CSS Box Model?',
        a: 'It includes content, padding, border, and margin around an HTML element.',
      },
      {
        q: 'Difference between relative, absolute, and fixed positioning?',
        a: 'Relative positions from itself, absolute from the positioned ancestor, and fixed from the viewport.',
      },
      {
        q: 'What is Flexbox used for?',
        a: 'It arranges elements in one dimension and simplifies alignment, spacing, and ordering.',
      },
    ],
    challenges: [
      {
        id: 'css-1',
        title: '1. Responsive Card Grid',
        desc: 'Create a card grid that adapts to the screen size.',
        hint: 'Use grid-template-columns and repeat(auto-fit, minmax()).',
        template:
          '.card-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n    gap: 20px;\n}',
        expected: 'CSS grid created',
      },
    ],
  },
  {
    key: 'javascript',
    label: 'JavaScript',
    title: 'JavaScript Development',
    shortDesc: 'DOM, ES6, Asynchronous JavaScript, APIs, and Modern Features.',
    category: 'web',
    accentColor: '#ca8a04',
    notesUrl: 'https://www.geeksforgeeks.org/javascript/javascript-tutorial/',
    videos: [
      { name: 'JavaScript Fundamentals', url: 'https://www.youtube.com/results?search_query=JavaScript+Tutorial+for+Beginners' },
      { name: 'DOM Manipulation', url: 'https://www.youtube.com/results?search_query=JavaScript+DOM+Manipulation' },
      { name: 'Async JavaScript', url: 'https://www.youtube.com/results?search_query=JavaScript+Promises+Async+Await' },
    ],
    interview: [
      {
        q: 'What is the difference between var, let, and const?',
        a: 'var is function-scoped, let is block-scoped, and const is block-scoped and cannot be reassigned.',
      },
      {
        q: 'What is a closure?',
        a: 'A closure is a function that retains access to variables from its lexical outer scope.',
      },
      {
        q: 'What is event bubbling?',
        a: 'An event propagates from the target element upward through its ancestors.',
      },
    ],
    challenges: [
      {
        id: 'js-1',
        title: '1. Sum Array Values',
        desc: 'Return the sum of all numbers in an array.',
        hint: 'Use reduce() or a for loop.',
        template:
          'function sum(values) {\n    return values.reduce((total, value) => total + value, 0);\n}\nconsole.log(sum([1, 2, 3, 4]));',
        expected: '10',
      },
    ],
  },
  {
    key: 'react',
    label: 'React',
    title: 'React Development',
    shortDesc: 'Components, Hooks, State, Props, Routing, and Context API.',
    category: 'web',
    accentColor: '#0284c7',
    notesUrl: 'https://react.dev/learn',
    videos: [
      { name: 'React Components and Props', url: 'https://www.youtube.com/results?search_query=React+Components+Props+Tutorial' },
      { name: 'React Hooks', url: 'https://www.youtube.com/results?search_query=React+Hooks+Tutorial' },
      { name: 'React Routing', url: 'https://www.youtube.com/results?search_query=React+Router+Tutorial' },
    ],
    interview: [
      {
        q: 'What is JSX?',
        a: 'JSX is a syntax extension that allows developers to write HTML-like structures in JavaScript.',
      },
      {
        q: 'What are props and state?',
        a: 'Props pass data from parent to child; state stores data that can change inside a component.',
      },
      {
        q: 'What does useEffect do?',
        a: 'useEffect performs side effects after rendering, such as API calls or subscriptions.',
      },
    ],
    challenges: [
      {
        id: 'react-1',
        title: '1. Counter Component',
        desc: 'Create a counter using React state.',
        hint: 'Use useState and increment the value using the setter function.',
        template:
          "function Counter() {\n    const [count, setCount] = React.useState(0);\n    return React.createElement('button', { onClick: () => setCount(count + 1) }, count);\n}",
        expected: 'Counter component',
      },
    ],
  },
  {
    key: 'nodejs',
    label: 'Node.js',
    title: 'Node.js Backend Development',
    shortDesc: 'Modules, Express, REST APIs, Middleware, and Authentication.',
    category: 'web',
    accentColor: '#43853d',
    notesUrl: 'https://www.geeksforgeeks.org/node-js/nodejs/',
    videos: [
      { name: 'Node.js Fundamentals', url: 'https://www.youtube.com/results?search_query=Node.js+Tutorial+for+Beginners' },
      { name: 'Express REST API', url: 'https://www.youtube.com/results?search_query=Express.js+REST+API+Tutorial' },
      { name: 'Node.js Authentication', url: 'https://www.youtube.com/results?search_query=Node.js+Authentication+Tutorial' },
    ],
    interview: [
      {
        q: 'What is Node.js?',
        a: "Node.js is a server-side JavaScript runtime built on Chrome's V8 engine.",
      },
      {
        q: 'What is middleware?',
        a: 'Middleware is a function that handles requests and responses and may pass control to the next function.',
      },
      {
        q: 'What is an event loop?',
        a: 'The event loop allows Node.js to execute non-blocking operations using callbacks, promises, and asynchronous APIs.',
      },
    ],
    challenges: [
      {
        id: 'node-1',
        title: '1. Create an Express Route',
        desc: 'Create a route that returns a welcome message.',
        hint: 'Use app.get(path, handler).',
        template:
          "const express = require('express');\nconst app = express();\napp.get('/welcome', (req, res) => {\n    res.send('Welcome');\n});",
        expected: 'Welcome',
      },
    ],
  },
  {
    key: 'networks',
    label: 'Computer Networks',
    title: 'Computer Networks',
    shortDesc: 'Protocols, TCP/IP, Routing, Switching, and Network Security.',
    category: 'systems',
    accentColor: '#2563eb',
    notesUrl: 'https://www.geeksforgeeks.org/computer-networks/computer-network-tutorials/',
    videos: [
      { name: 'OSI and TCP/IP Models', url: 'https://www.youtube.com/results?search_query=OSI+TCP+IP+Model+Tutorial' },
      { name: 'IP Addressing', url: 'https://www.youtube.com/results?search_query=IP+Addressing+Subnetting+Tutorial' },
      { name: 'Routing and Switching', url: 'https://www.youtube.com/results?search_query=Routing+Switching+Tutorial' },
    ],
    interview: [
      {
        q: 'What is the OSI model?',
        a: 'A seven-layer model: Physical, Data Link, Network, Transport, Session, Presentation, and Application.',
      },
      {
        q: 'Difference between TCP and UDP?',
        a: 'TCP is reliable and connection-oriented; UDP is faster and connectionless without guaranteed delivery.',
      },
      {
        q: 'What is DNS?',
        a: 'DNS translates human-readable domain names into IP addresses.',
      },
    ],
    challenges: [
      {
        id: 'net-1',
        title: '1. Identify IP Network Class',
        desc: 'Identify whether an IP address begins in Class A, B, or C.',
        hint: 'Check the first octet: 1-126, 128-191, or 192-223.',
        template:
          "def network_class(ip):\n    first = int(ip.split('.')[0])\n    if 1 <= first <= 126: return 'Class A'\n    if 128 <= first <= 191: return 'Class B'\n    if 192 <= first <= 223: return 'Class C'\n\nprint(network_class('192.168.1.1'))",
        expected: 'Class C',
      },
    ],
  },
  {
    key: 'ai',
    label: 'Artificial Intelligence',
    title: 'Artificial Intelligence',
    shortDesc: 'Search Algorithms, Knowledge Representation, NLP, and Neural Networks.',
    category: 'emerging',
    accentColor: '#9333ea',
    notesUrl: 'https://www.geeksforgeeks.org/artificial-intelligence/artificial-intelligence/',
    videos: [
      { name: 'AI Introduction', url: 'https://www.youtube.com/results?search_query=Artificial+Intelligence+Introduction+Tutorial' },
      { name: 'Search Algorithms', url: 'https://www.youtube.com/results?search_query=AI+Search+Algorithms+Tutorial' },
      { name: 'Expert Systems', url: 'https://www.youtube.com/results?search_query=Expert+Systems+Artificial+Intelligence' },
    ],
    interview: [
      {
        q: 'What is Artificial Intelligence?',
        a: 'AI enables machines to perform tasks that normally require human intelligence.',
      },
      {
        q: 'What is heuristic search?',
        a: 'Heuristic search uses problem-specific estimates to guide search toward a goal efficiently.',
      },
      {
        q: 'Difference between AI, ML, and Deep Learning?',
        a: 'AI is the broad field, ML learns patterns from data, and deep learning uses multi-layer neural networks.',
      },
    ],
    challenges: [
      {
        id: 'ai-1',
        title: '1. BFS Goal Search',
        desc: 'Use breadth-first search to find the shortest path in a graph.',
        hint: 'Use a queue and track visited nodes.',
        template:
          'from collections import deque\n\ndef bfs(graph, start, goal):\n    queue = deque([[start]])\n    visited = {start}\n    while queue:\n        path = queue.popleft()\n        node = path[-1]\n        if node == goal:\n            return path\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(path + [neighbor])',
        expected: 'Shortest path',
      },
    ],
  },
  {
    key: 'ml',
    label: 'Machine Learning',
    title: 'Machine Learning',
    shortDesc: 'Regression, Classification, Clustering, and Model Evaluation.',
    category: 'emerging',
    accentColor: '#7c3aed',
    notesUrl: 'https://www.geeksforgeeks.org/machine-learning/machine-learning/',
    videos: [
      { name: 'Machine Learning Basics', url: 'https://www.youtube.com/results?search_query=Machine+Learning+Tutorial+for+Beginners' },
      { name: 'Regression', url: 'https://www.youtube.com/results?search_query=Linear+Regression+Tutorial' },
      { name: 'Model Evaluation', url: 'https://www.youtube.com/results?search_query=Machine+Learning+Model+Evaluation' },
    ],
    interview: [
      {
        q: 'What is supervised learning?',
        a: 'Supervised learning trains a model using labeled input-output examples.',
      },
      {
        q: 'What is overfitting?',
        a: 'Overfitting occurs when a model learns training noise and performs poorly on new data.',
      },
      {
        q: 'What is the training-test split?',
        a: 'Data is divided into a training set for learning and a test set for unbiased evaluation.',
      },
    ],
    challenges: [
      {
        id: 'ml-1',
        title: '1. Mean Absolute Error',
        desc: 'Calculate mean absolute error for predicted values.',
        hint: 'Sum absolute differences and divide by the number of values.',
        template:
          'def mae(actual, predicted):\n    return sum(abs(a - p) for a, p in zip(actual, predicted)) / len(actual)\n\nprint(mae([3, 5, 7], [2, 5, 10]))',
        expected: '1.6666666666666667',
      },
    ],
  },
  {
    key: 'cybersecurity',
    label: 'Cyber Security',
    title: 'Cyber Security',
    shortDesc: 'Threats, Cryptography, Network Security, and Secure Coding.',
    category: 'emerging',
    accentColor: '#dc2626',
    notesUrl: 'https://www.geeksforgeeks.org/ethical-hacking/cyber-security-tutorial/',
    videos: [
      { name: 'Cyber Security Fundamentals', url: 'https://www.youtube.com/results?search_query=Cyber+Security+Tutorial+for+Beginners' },
      { name: 'Cryptography Basics', url: 'https://www.youtube.com/results?search_query=Cryptography+Basics+Tutorial' },
      { name: 'Network Security', url: 'https://www.youtube.com/results?search_query=Network+Security+Tutorial' },
    ],
    interview: [
      {
        q: 'What is encryption?',
        a: 'Encryption converts readable plaintext into unreadable ciphertext using cryptographic algorithms and keys.',
      },
      {
        q: 'What is the CIA triad?',
        a: 'Confidentiality, Integrity, and Availability are core security principles.',
      },
      {
        q: 'What is phishing?',
        a: 'Phishing is a social-engineering attack that tricks users into revealing sensitive information.',
      },
    ],
    challenges: [
      {
        id: 'cyber-1',
        title: '1. Validate Strong Password',
        desc: 'Check whether a password is strong.',
        hint: 'Require length, uppercase, lowercase, digit, and special character.',
        template:
          "import re\n\ndef strong_password(password):\n    return (len(password) >= 8\n            and re.search(r'[A-Z]', password)\n            and re.search(r'[a-z]', password)\n            and re.search(r'[0-9]', password)\n            and re.search(r'[!@#$%^&*]', password))\n\nprint(strong_password('Secure#123'))",
        expected: 'True',
      },
    ],
  },
  {
    key: 'cloud',
    label: 'Cloud Computing',
    title: 'Cloud Computing',
    shortDesc: 'Virtualization, IaaS, PaaS, SaaS, Containers, and Deployment.',
    category: 'emerging',
    accentColor: '#0ea5e9',
    notesUrl: 'https://www.geeksforgeeks.org/cloud-computing/cloud-computing/',
    videos: [
      { name: 'Cloud Computing Basics', url: 'https://www.youtube.com/results?search_query=Cloud+Computing+Tutorial+for+Beginners' },
      { name: 'Virtualization', url: 'https://www.youtube.com/results?search_query=Virtualization+Cloud+Computing' },
      { name: 'Docker and Containers', url: 'https://www.youtube.com/results?search_query=Docker+Tutorial+for+Beginners' },
    ],
    interview: [
      {
        q: 'What are IaaS, PaaS, and SaaS?',
        a: 'IaaS provides infrastructure, PaaS provides a development platform, and SaaS provides ready-to-use applications.',
      },
      {
        q: 'What is virtualization?',
        a: 'Virtualization creates virtual resources from physical hardware using a hypervisor.',
      },
      {
        q: 'What is a container?',
        a: 'A container packages an application with dependencies for consistent deployment across environments.',
      },
    ],
    challenges: [
      {
        id: 'cloud-1',
        title: '1. Identify the Service Model',
        desc: 'Map cloud service descriptions to IaaS, PaaS, or SaaS.',
        hint: 'Infrastructure = IaaS, Development platform = PaaS, Ready app = SaaS.',
        template:
          "def service_model(description):\n    text = description.lower()\n    if 'infrastructure' in text: return 'IaaS'\n    if 'platform' in text: return 'PaaS'\n    if 'application' in text: return 'SaaS'\n\nprint(service_model('A ready-to-use application'))",
        expected: 'SaaS',
      },
    ],
  },
];
