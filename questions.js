// questions.js
// Quiz data is kept in its own file so it's easy to edit/extend
// without touching the app logic in script.js.
//
// Structure: questionBank[category][difficulty] = array of question objects
// Each question object: { question, options: [4 strings], correctIndex }

const questionBank = {

  javascript: {
    easy: [
      { question: "Which keyword declares a variable that cannot be reassigned?", options: ["var", "let", "const", "static"], correctIndex: 2 },
      { question: "What does '===' check in JavaScript?", options: ["Value only", "Type only", "Value and type", "Reference only"], correctIndex: 2 },
      { question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correctIndex: 0 },
      { question: "What is the result of typeof 'hello'?", options: ["object", "string", "number", "undefined"], correctIndex: 1 },
      { question: "Which symbol is used for single-line comments?", options: ["/* */", "<!-- -->", "//", "#"], correctIndex: 2 },
      { question: "Which function converts a string to an integer?", options: ["parseInt()", "toInt()", "Number.string()", "intVal()"], correctIndex: 0 },
      { question: "What does JSON stand for?", options: ["Java Standard Object Notation", "JavaScript Object Notation", "Java Source Open Network", "JavaScript Online Notation"], correctIndex: 1 },
      { question: "Which operator is used for string concatenation?", options: ["&", "+", "%", "*"], correctIndex: 1 },
      { question: "Which method removes the last element from an array?", options: ["pop()", "push()", "splice(0)", "shift()"], correctIndex: 0 },
      { question: "What value does an empty array's length property return?", options: ["null", "undefined", "0", "-1"], correctIndex: 2 }
    ],
    medium: [
      { question: "What is a closure in JavaScript?", options: ["A loop that never ends", "A function with access to its outer scope even after the outer function returns", "A way to close a browser tab", "A type of array method"], correctIndex: 1 },
      { question: "What does the 'this' keyword refer to inside a regular function called without an object?", options: ["The global object (or undefined in strict mode)", "Always the window object", "The function itself", "null always"], correctIndex: 0 },
      { question: "Which array method creates a new array with elements that pass a test?", options: ["map()", "filter()", "forEach()", "reduce()"], correctIndex: 1 },
      { question: "What is hoisting in JavaScript?", options: ["Moving code to the cloud", "Variable and function declarations being moved to the top of their scope during compilation", "A method to optimize loops", "Combining multiple files"], correctIndex: 1 },
      { question: "What does the spread operator (...) do with an array?", options: ["Deletes the array", "Expands array elements individually", "Sorts the array", "Reverses the array"], correctIndex: 1 },
      { question: "Which keyword is used to handle exceptions in JavaScript?", options: ["try/catch", "if/else", "switch", "loop/break"], correctIndex: 0 },
      { question: "What is the difference between 'let' and 'var'?", options: ["No difference", "let is block-scoped, var is function-scoped", "var is block-scoped, let is function-scoped", "let cannot be reassigned"], correctIndex: 1 },
      { question: "What does Array.prototype.map() return?", options: ["The original array", "undefined", "A new array with transformed elements", "A single value"], correctIndex: 2 },
      { question: "What is a Promise used for in JavaScript?", options: ["Styling elements", "Handling asynchronous operations", "Declaring variables", "Looping over arrays"], correctIndex: 1 },
      { question: "What does the '==' operator do differently from '==='?", options: ["Nothing, they are identical", "It compares values after type coercion", "It compares only types", "It always returns false"], correctIndex: 1 }
    ],
    hard: [
      { question: "What is the output of: console.log(typeof NaN)?", options: ["NaN", "undefined", "number", "object"], correctIndex: 2 },
      { question: "What is the event loop responsible for in JavaScript?", options: ["Compiling code", "Managing execution of synchronous and asynchronous code", "Rendering the DOM only", "Garbage collection only"], correctIndex: 1 },
      { question: "What is the difference between 'call' and 'apply'?", options: ["call takes an array of arguments, apply takes them individually", "apply takes an array of arguments, call takes them individually", "They are exactly the same", "call only works on arrow functions"], correctIndex: 1 },
      { question: "What is a microtask in JavaScript's event loop?", options: ["A task that runs before macrotasks like setTimeout, e.g. Promise callbacks", "A task that never completes", "A synchronous function call", "A type of DOM event"], correctIndex: 0 },
      { question: "What does Object.freeze() do?", options: ["Deletes an object", "Prevents new properties from being added and existing ones from being changed", "Converts an object to JSON", "Pauses object methods"], correctIndex: 1 },
      { question: "What is currying in JavaScript?", options: ["A way to loop over objects", "Transforming a function with multiple arguments into a sequence of functions each taking one argument", "A method to sort arrays", "A type of error handling"], correctIndex: 1 },
      { question: "What is the prototype chain used for?", options: ["Styling DOM elements", "Property and method lookup through inheritance", "Managing network requests", "Formatting strings"], correctIndex: 1 },
      { question: "What does 'use strict' do in JavaScript?", options: ["Enables a stricter parsing and error handling mode", "Disables all errors", "Speeds up code execution", "Converts code to TypeScript"], correctIndex: 0 },
      { question: "What is the difference between debounce and throttle?", options: ["They are the same technique", "Debounce delays execution until calls stop; throttle limits execution to a fixed rate", "Throttle delays execution until calls stop; debounce limits to a fixed rate", "Neither relates to function execution timing"], correctIndex: 1 },
      { question: "What does the WeakMap object allow that a regular Map does not?", options: ["Storing primitive keys", "Keys to be garbage collected when there are no other references to them", "Faster iteration than Map", "Storing functions as values"], correctIndex: 1 }
    ]
  },

  dsa: {
    easy: [
      { question: "What is the time complexity of accessing an element in an array by index?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correctIndex: 0 },
      { question: "Which data structure uses LIFO (Last In First Out) order?", options: ["Queue", "Stack", "Array", "Linked List"], correctIndex: 1 },
      { question: "Which data structure uses FIFO (First In First Out) order?", options: ["Stack", "Queue", "Tree", "Graph"], correctIndex: 1 },
      { question: "What is the time complexity of binary search on a sorted array?", options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], correctIndex: 2 },
      { question: "Which of these is not a linear data structure?", options: ["Array", "Linked List", "Tree", "Stack"], correctIndex: 2 },
      { question: "What is the worst case time complexity of bubble sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], correctIndex: 2 },
      { question: "In a singly linked list, each node contains data and what else?", options: ["A pointer to the previous node", "A pointer to the next node", "An index value", "A hash key"], correctIndex: 1 },
      { question: "What does a stack's 'push' operation do?", options: ["Removes the top element", "Adds an element to the top", "Sorts the stack", "Empties the stack"], correctIndex: 1 },
      { question: "What is the height of a tree with only one node (the root)?", options: ["1", "0", "-1", "Undefined"], correctIndex: 1 },
      { question: "Which traversal visits the root node first, then left subtree, then right subtree?", options: ["Inorder", "Postorder", "Preorder", "Level order"], correctIndex: 2 }
    ],
    medium: [
      { question: "What is the average time complexity of search in a hash table?", options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], correctIndex: 2 },
      { question: "Which sorting algorithm has the best average time complexity among these?", options: ["Bubble sort", "Selection sort", "Merge sort", "Insertion sort"], correctIndex: 2 },
      { question: "What is the main idea behind dynamic programming?", options: ["Always using recursion", "Breaking a problem into overlapping subproblems and storing their results", "Sorting data before processing", "Using only iterative loops"], correctIndex: 1 },
      { question: "In a binary search tree, where are values smaller than the root placed?", options: ["Right subtree", "Left subtree", "Anywhere", "They cannot be placed"], correctIndex: 1 },
      { question: "What is the time complexity of inserting into a hash table in the average case?", options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], correctIndex: 1 },
      { question: "Which algorithm is commonly used to find the shortest path in a weighted graph with non-negative edges?", options: ["DFS", "BFS", "Dijkstra's algorithm", "Bubble sort"], correctIndex: 2 },
      { question: "What does Kadane's algorithm solve?", options: ["Shortest path", "Maximum subarray sum", "Sorting an array", "Finding duplicates"], correctIndex: 1 },
      { question: "What is the space complexity of an iterative algorithm using O(1) extra variables?", options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"], correctIndex: 1 },
      { question: "Which data structure is typically used to implement recursion internally?", options: ["Queue", "Stack", "Heap", "Graph"], correctIndex: 1 },
      { question: "What is the time complexity of merge sort?", options: ["O(n)", "O(n^2)", "O(n log n)", "O(log n)"], correctIndex: 2 }
    ],
    hard: [
      { question: "What is the time complexity of building a heap from an unsorted array?", options: ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"], correctIndex: 1 },
      { question: "Which technique does the Floyd-Warshall algorithm use to find shortest paths between all pairs of nodes?", options: ["Greedy approach", "Dynamic programming", "Divide and conquer", "Backtracking"], correctIndex: 1 },
      { question: "What is the time complexity of finding a cycle in a directed graph using DFS?", options: ["O(V + E)", "O(V^2)", "O(E^2)", "O(V * E)"], correctIndex: 0 },
      { question: "In a trie data structure, what does each node typically represent?", options: ["A complete word only", "A character along with links to child nodes", "A random hash value", "An array index"], correctIndex: 1 },
      { question: "What is the amortized time complexity of dynamic array (like ArrayList) insertion at the end?", options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"], correctIndex: 1 },
      { question: "Which algorithmic paradigm does the 0/1 Knapsack problem typically use for an optimal solution?", options: ["Greedy", "Dynamic programming", "Brute force only", "Divide and conquer only"], correctIndex: 1 },
      { question: "What is the time complexity of the union-find (disjoint set) operations with path compression and union by rank?", options: ["O(n)", "O(log n)", "Nearly O(1) amortized", "O(n^2)"], correctIndex: 2 },
      { question: "What is a key property of a self-balancing binary search tree like AVL or Red-Black tree?", options: ["It guarantees O(log n) height", "It guarantees O(1) search always", "It removes the need for rotations", "It only stores sorted arrays"], correctIndex: 0 },
      { question: "What is the time complexity of quicksort in the worst case?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], correctIndex: 2 },
      { question: "What does the term 'memoization' refer to in algorithm design?", options: ["Sorting an array in place", "Caching results of expensive function calls to avoid recomputation", "Reducing memory usage to zero", "A type of graph traversal"], correctIndex: 1 }
    ]
  },

  dbms: {
    easy: [
      { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "Structured Question Language"], correctIndex: 0 },
      { question: "Which SQL command is used to retrieve data from a database?", options: ["INSERT", "UPDATE", "SELECT", "DELETE"], correctIndex: 2 },
      { question: "What is a primary key?", options: ["A key that can have duplicate values", "A column that uniquely identifies each row in a table", "A key used only for foreign tables", "A password for the database"], correctIndex: 1 },
      { question: "Which command is used to remove a table completely from a database?", options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"], correctIndex: 1 },
      { question: "What does DDL stand for?", options: ["Data Definition Language", "Data Display Language", "Data Deletion Language", "Database Description Language"], correctIndex: 0 },
      { question: "Which clause is used to filter rows in SQL?", options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"], correctIndex: 2 },
      { question: "What is a foreign key used for?", options: ["To encrypt data", "To link one table to another by referencing its primary key", "To speed up all queries", "To remove duplicate rows"], correctIndex: 1 },
      { question: "Which of these is not a type of SQL JOIN?", options: ["INNER JOIN", "LEFT JOIN", "OUTER JOIN", "MERGE JOIN"], correctIndex: 3 },
      { question: "What does NULL represent in a database column?", options: ["Zero", "An empty string", "Absence of a value", "A negative number"], correctIndex: 2 },
      { question: "Which command is used to add a new row to a table?", options: ["INSERT", "ADD", "CREATE", "APPEND"], correctIndex: 0 }
    ],
    medium: [
      { question: "What is normalization in a database?", options: ["Encrypting data for security", "Organizing data to reduce redundancy and improve integrity", "Increasing storage space", "Sorting tables alphabetically"], correctIndex: 1 },
      { question: "What does the ACID acronym stand for in transactions?", options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Consistency, Integration, Durability", "Atomicity, Concurrency, Isolation, Data", "Access, Control, Integrity, Data"], correctIndex: 0 },
      { question: "What is the purpose of a GROUP BY clause?", options: ["To sort rows alphabetically", "To group rows sharing a property so aggregate functions can be applied", "To delete grouped rows", "To join two tables"], correctIndex: 1 },
      { question: "Which normal form removes partial dependency on a composite key?", options: ["1NF", "2NF", "3NF", "BCNF"], correctIndex: 1 },
      { question: "What is a deadlock in a database system?", options: ["A query that returns no results", "A situation where two transactions wait on each other indefinitely for resources", "A type of index", "A failed backup"], correctIndex: 1 },
      { question: "What is the difference between DELETE and TRUNCATE?", options: ["No difference", "DELETE can use WHERE and is logged row by row; TRUNCATE removes all rows and is generally faster", "TRUNCATE can use WHERE, DELETE cannot", "DELETE removes the table structure"], correctIndex: 1 },
      { question: "What does a composite key consist of?", options: ["A single unique column", "Two or more columns combined to form a unique identifier", "Only foreign keys", "A key with no constraints"], correctIndex: 1 },
      { question: "What is the purpose of an index in a database table?", options: ["To make data smaller", "To speed up data retrieval at the cost of extra storage and write overhead", "To enforce primary key uniqueness only", "To encrypt sensitive columns"], correctIndex: 1 },
      { question: "What does the HAVING clause do that WHERE cannot?", options: ["Filters rows before grouping", "Filters groups after aggregation", "Joins tables", "Sorts results"], correctIndex: 1 },
      { question: "What is a view in SQL?", options: ["A physical copy of a table", "A virtual table based on the result of a stored query", "A type of index", "A backup file"], correctIndex: 1 }
    ],
    hard: [
      { question: "What problem does Boyce-Codd Normal Form (BCNF) solve that 3NF does not always handle?", options: ["Multivalued dependency", "Anomalies caused by certain functional dependencies among candidate keys", "Storage compression", "Primary key uniqueness"], correctIndex: 1 },
      { question: "What is the difference between optimistic and pessimistic concurrency control?", options: ["Optimistic assumes conflicts are rare and checks at commit time; pessimistic locks resources upfront to prevent conflicts", "They are identical strategies", "Pessimistic never uses locks", "Optimistic always uses locks"], correctIndex: 0 },
      { question: "What is a multivalued dependency, addressed by 4NF?", options: ["A dependency between two non-key attributes", "A situation where one attribute determines a set of values for another, independent of other attributes", "A dependency only on the primary key", "A type of join condition"], correctIndex: 1 },
      { question: "What isolation level prevents dirty reads but may still allow non-repeatable reads?", options: ["Read Uncommitted", "Read Committed", "Serializable", "Snapshot"], correctIndex: 1 },
      { question: "What is a covering index?", options: ["An index that covers all tables in a database", "An index that contains all the columns needed to satisfy a query without accessing the table", "A backup index", "An index used only for foreign keys"], correctIndex: 1 },
      { question: "What does the term 'sharding' refer to in database systems?", options: ["Encrypting a database", "Horizontally partitioning data across multiple database instances", "Creating indexes automatically", "Merging two databases into one"], correctIndex: 1 },
      { question: "What is the main difference between a clustered and non-clustered index?", options: ["A clustered index determines the physical order of data in the table; a non-clustered index does not", "Non-clustered indexes are always faster", "A table can have multiple clustered indexes", "Clustered indexes only work on text columns"], correctIndex: 0 },
      { question: "What is write-ahead logging (WAL) used for?", options: ["Speeding up SELECT queries only", "Ensuring durability and recovery by logging changes before they are applied to the database", "Compressing stored data", "Encrypting transaction logs"], correctIndex: 1 },
      { question: "What is the main goal of denormalization?", options: ["Always reducing storage to a minimum", "Improving read performance by introducing some redundancy, at the cost of write complexity", "Eliminating all foreign keys", "Increasing the number of joins needed"], correctIndex: 1 },
      { question: "In the context of distributed databases, what does the CAP theorem state?", options: ["A system can guarantee Consistency, Availability, and Partition tolerance all at once", "A distributed system can only guarantee two of Consistency, Availability, and Partition tolerance at the same time", "CAP relates only to single-node databases", "CAP stands for Cache, Access, Performance"], correctIndex: 1 }
    ]
  },

  oops: {
    easy: [
      { question: "What does OOP stand for?", options: ["Object Oriented Programming", "Open Operation Process", "Optional Object Protocol", "Ordered Object Pattern"], correctIndex: 0 },
      { question: "What is a class in OOP?", options: ["An instance of an object", "A blueprint for creating objects", "A type of loop", "A built-in function"], correctIndex: 1 },
      { question: "What is an object in OOP?", options: ["A blueprint", "An instance of a class", "A function name", "A data type"], correctIndex: 1 },
      { question: "Which OOP concept allows a class to inherit properties from another class?", options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"], correctIndex: 2 },
      { question: "What is encapsulation?", options: ["Hiding internal details and exposing only necessary parts of an object", "Creating multiple objects at once", "Inheriting from multiple classes", "Writing code without functions"], correctIndex: 0 },
      { question: "What is a constructor used for?", options: ["Destroying an object", "Initializing an object when it is created", "Looping through an array", "Importing a class"], correctIndex: 1 },
      { question: "What does 'private' access modifier mean for a class member?", options: ["Accessible from anywhere", "Accessible only within the class itself", "Accessible only by subclasses", "Accessible only outside the class"], correctIndex: 1 },
      { question: "What is method overriding?", options: ["Defining multiple methods with the same name but different parameters", "A subclass providing a specific implementation of a method already defined in its parent class", "Calling a method twice", "Deleting a method"], correctIndex: 1 },
      { question: "What is an abstract class?", options: ["A class that cannot have any methods", "A class that cannot be instantiated directly and may contain abstract methods", "A class with only static members", "A class used only for testing"], correctIndex: 1 },
      { question: "What is the term for creating multiple methods with the same name but different parameters?", options: ["Overriding", "Overloading", "Inheritance", "Encapsulation"], correctIndex: 1 }
    ],
    medium: [
      { question: "What is polymorphism in OOP?", options: ["The ability of an object to take many forms, allowing methods to behave differently based on the object calling them", "Hiding data inside a class", "Creating a single class for all objects", "Storing data in arrays"], correctIndex: 0 },
      { question: "What is the difference between method overloading and method overriding?", options: ["They are the same", "Overloading is same name with different parameters in the same class; overriding is redefining a parent method in a subclass", "Overriding happens only in the same class", "Overloading requires inheritance"], correctIndex: 1 },
      { question: "What is an interface in OOP languages like Java?", options: ["A class with implemented methods only", "A contract that defines methods a class must implement, without providing implementation", "A type of loop construct", "A private variable"], correctIndex: 1 },
      { question: "What is the purpose of the 'super' keyword in many OOP languages?", options: ["To create a new object", "To refer to the parent class and access its members or constructor", "To delete an object", "To declare a static method"], correctIndex: 1 },
      { question: "What is composition in OOP (has-a relationship)?", options: ["A class inheriting from another class", "A class containing an instance of another class as a member to reuse functionality", "Defining multiple constructors", "A type of polymorphism only"], correctIndex: 1 },
      { question: "What does the Singleton design pattern ensure?", options: ["A class can have unlimited instances", "A class has only one instance and provides a global point of access to it", "All methods in a class are static", "A class cannot be inherited"], correctIndex: 1 },
      { question: "What is dependency injection?", options: ["A technique where an object's dependencies are provided externally rather than created internally", "A way to inject bugs into code for testing", "A type of inheritance", "A method of encrypting dependencies"], correctIndex: 0 },
      { question: "What is the difference between an abstract class and an interface (in languages that distinguish them)?", options: ["No difference at all", "An abstract class can have both implemented and abstract methods plus state; an interface traditionally defines only method signatures", "Interfaces always have constructors", "Abstract classes cannot have any methods"], correctIndex: 1 },
      { question: "What is a many-to-many association in OOP design?", options: ["One object relates to exactly one other object", "Multiple instances of one class can relate to multiple instances of another class", "An object relates only to itself", "A class with no relationships"], correctIndex: 1 },
      { question: "What does 'this' keyword typically refer to inside a non-static method?", options: ["The class definition", "The current instance of the object the method was called on", "A static variable", "The parent class only"], correctIndex: 1 }
    ],
    hard: [
      { question: "What is the Liskov Substitution Principle in SOLID design?", options: ["Subclasses should be substitutable for their base classes without altering correct program behavior", "Every class should have only one responsibility", "Classes should depend only on interfaces", "A class should be open for extension but closed for modification"], correctIndex: 0 },
      { question: "What problem does the Open/Closed Principle address?", options: ["Classes should be open for modification but closed for extension", "Software entities should be open for extension but closed for modification", "All classes must be abstract", "Interfaces must have a single method"], correctIndex: 1 },
      { question: "What is the diamond problem in multiple inheritance?", options: ["A performance issue with deeply nested classes", "Ambiguity that arises when a class inherits from two classes that both inherit from a common base class", "A naming conflict between variables", "An error in constructor chaining only"], correctIndex: 1 },
      { question: "What is the difference between composition and inheritance in terms of coupling?", options: ["Inheritance generally creates tighter coupling between classes than composition", "Composition always creates tighter coupling than inheritance", "Both create identical coupling", "Neither affects coupling"], correctIndex: 0 },
      { question: "What is the Interface Segregation Principle?", options: ["Clients should not be forced to depend on interfaces they do not use", "All interfaces should be combined into one large interface", "Interfaces should never have more than one implementation", "Classes should not implement interfaces"], correctIndex: 0 },
      { question: "What is the purpose of the Factory design pattern?", options: ["To directly expose constructors to client code", "To encapsulate object creation logic, letting subclasses or methods decide which object to instantiate", "To prevent any object creation", "To merge multiple classes into one"], correctIndex: 1 },
      { question: "What does 'favor composition over inheritance' generally mean in design?", options: ["Inheritance should never be used", "Prefer building behavior by combining smaller objects rather than relying on deep inheritance hierarchies, to reduce fragility", "Composition is only useful for static methods", "Inheritance is always faster"], correctIndex: 1 },
      { question: "What is the Dependency Inversion Principle?", options: ["High-level modules should depend on low-level modules directly", "High-level modules should not depend on low-level modules directly; both should depend on abstractions", "Low-level modules should never be abstracted", "Dependencies should always be hardcoded"], correctIndex: 1 },
      { question: "What is method resolution order (MRO) relevant to in OOP languages supporting multiple inheritance?", options: ["The order in which constructors are deleted", "The order in which base classes are searched when resolving a method call", "The order of variable declarations", "The order of file imports"], correctIndex: 1 },
      { question: "What is the key distinction between an abstract method and a virtual method?", options: ["An abstract method has no implementation and must be overridden; a virtual method provides a default implementation that can optionally be overridden", "They are exactly the same in all languages", "A virtual method cannot be overridden", "An abstract method always has an implementation"], correctIndex: 0 }
    ]
  }

};