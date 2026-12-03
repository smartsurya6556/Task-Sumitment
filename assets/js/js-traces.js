// JavaScript (Frontend) Console-Task Days (1-10, 12-14) Live Code Reader & Execution Trace Presets
window.JS_LIVE_TRACES = {
  1: {
    title: 'Day 1: JavaScript Basics & Casing in IT Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. camelCase Variables',
        title: 'camelCase Declaration & Output',
        blockNames: { 0: '1. Declare Vars (Red)', 1: '2. Read Values (Amber)', 2: '3. Format Output (Sky)', 3: '4. Console Log (Emerald)' },
        code: `var userName = "surya";
var userAge = "24";
var userEmail = "jeyasurya6556@gmail.com";
var bankingAim = "profit";
console.log("User:", userName, "| Age:", userAge);
console.log("Aim:", bankingAim);`,
        lineBlocks: [0, 0, 0, 0, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize userName = "surya" using camelCase', vars: { userName: 'surya' }, ui: [{ label: 'camelCase', value: 'userName = "surya"', block: 0 }], console: [] },
          { line: 2, nextLine: 3, block: 0, note: 'Store userAge = "24"', vars: { userName: 'surya', userAge: '24' }, ui: [{ label: 'userAge', value: '"24"', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 1, note: 'Store email & bankingAim = "profit"', vars: { userName: 'surya', bankingAim: 'profit' }, ui: [{ label: 'bankingAim', value: '"profit"', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 3, note: 'Log user details to console', vars: { userName: 'surya', userAge: '24' }, ui: [{ label: 'User Info', value: 'surya | 24', block: 3 }], console: ['User: surya | Age: 24'] },
          { line: 6, nextLine: 6, block: 3, note: 'Log bankingAim to console', vars: { bankingAim: 'profit' }, ui: [{ label: 'User: surya | 24', sub: 'Email: jeyasurya6556@gmail.com', value: 'Aim: profit', block: 3 }], console: ['User: surya | Age: 24', 'Aim: profit'] }
        ]
      },
      {
        label: '2. snake_case & kebab-case',
        title: 'Comparing IT Naming Conventions',
        blockNames: { 0: '1. snake_case (Red)', 1: '2. kebab-case Note (Amber)', 2: '3. Summary (Sky)', 3: '4. Output (Emerald)' },
        code: `let snake_casing = "Casing In IT";
let light_speed = "Traveling Speed";
let dark_mode = "use in Night time";
// CSS/URL kebab-case: "user-profile-card"
console.log(snake_casing, "|", light_speed);
console.log("Mode:", dark_mode);`,
        lineBlocks: [0, 0, 0, 1, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Assign snake_casing with underscore separator', vars: { snake_casing: 'Casing In IT' }, ui: [{ label: 'snake_case', value: 'snake_casing', block: 0 }], console: [] },
          { line: 3, nextLine: 5, block: 1, note: 'Assign light_speed & dark_mode', vars: { light_speed: 'Traveling Speed', dark_mode: 'use in Night time' }, ui: [{ label: 'kebab-case (CSS)', value: 'user-profile-card', block: 1 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Print casing variables to console', vars: { snake_casing: 'Casing In IT', dark_mode: 'use in Night time' }, ui: [{ label: 'Casing Conventions', value: 'camel / snake / kebab', block: 3 }], console: ['Casing In IT | Traveling Speed', 'Mode: use in Night time'] }
        ]
      }
    ]
  },
  2: {
    title: 'Day 2: Variables & Data Types (var, let, const) Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. var (Strings)',
        title: 'var Declarations & Logging',
        blockNames: { 0: '1. var Strings (Red)', 1: '2. Store Values (Amber)', 2: '3. Verify Type (Sky)', 3: '4. Console Output (Emerald)' },
        code: `var userName = "Surya";
var whereCity = "Chennai";
var myCompany = "Google";
var jobRoll = "Developer";
console.log(userName, whereCity);
console.log(myCompany, "-", jobRoll);`,
        lineBlocks: [0, 0, 1, 1, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'var userName = "Surya" (string)', vars: { userName: 'Surya' }, ui: [{ label: 'var userName', value: '"Surya"', block: 0 }], console: [] },
          { line: 3, nextLine: 5, block: 1, note: 'Assign whereCity, myCompany, jobRoll', vars: { whereCity: 'Chennai', myCompany: 'Google', jobRoll: 'Developer' }, ui: [{ label: 'typeof values', value: 'string', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Log var string values', vars: { userName: 'Surya', myCompany: 'Google' }, ui: [{ label: 'Surya (Chennai)', value: 'Google - Developer', block: 3 }], console: ['Surya Chennai', 'Google - Developer'] }
        ]
      },
      {
        label: '2. let (Numbers)',
        title: 'let Numeric Declarations',
        blockNames: { 0: '1. let Numbers (Red)', 1: '2. Assign Values (Amber)', 2: '3. Reassign Check (Sky)', 3: '4. Output (Emerald)' },
        code: `let userAge = 20;
let userMarks = 85;
let userSalary = 25000;
userMarks = 90;
console.log("Age:", userAge, "Marks:", userMarks);
console.log("Salary:", userSalary);`,
        lineBlocks: [0, 0, 0, 2, 3, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Initialize userAge=20, userMarks=85, userSalary=25000', vars: { userAge: 20, userMarks: 85, userSalary: 25000 }, ui: [{ label: 'let Numbers', value: '20, 85, 25000', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: 'let allows reassignment: userMarks updated 85 -> 90', vars: { userMarks: 90 }, ui: [{ label: 'Reassigned userMarks', value: '85 -> 90', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Log updated numeric values', vars: { userAge: 20, userMarks: 90, userSalary: 25000 }, ui: [{ label: 'Final Numbers', value: 'Age 20 | Marks 90', block: 3 }], console: ['Age: 20 Marks: 90', 'Salary: 25000'] }
        ]
      },
      {
        label: '3. const (Booleans)',
        title: 'const Boolean Flags',
        blockNames: { 0: '1. const Booleans (Red)', 1: '2. Read Flags (Amber)', 2: '3. Check Status (Sky)', 3: '4. Output (Emerald)' },
        code: `const isStudent = true;
const isLoggedIn = true;
const isAdmin = false;
console.log("Student:", isStudent);
console.log("LoggedIn:", isLoggedIn, "Admin:", isAdmin);`,
        lineBlocks: [0, 0, 0, 3, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Declare immutable const boolean flags', vars: { isStudent: true, isLoggedIn: true, isAdmin: false }, ui: [{ label: 'Flags Set', value: 'true / true / false', block: 0 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Log boolean constants', vars: { isStudent: true, isLoggedIn: true, isAdmin: false }, ui: [{ label: 'Auth State', value: 'LoggedIn: true | Admin: false', block: 3 }], console: ['Student: true', 'LoggedIn: true Admin: false'] }
        ]
      }
    ]
  },
  3: {
    title: 'Day 3: Operators, Statements & Expressions Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Assignment & Increment',
        title: 'Compound Assignment & ++ / ** Operators',
        blockNames: { 0: '1. Variables (Red)', 1: '2. Arithmetic (Amber)', 2: '3. Increment (Sky)', 3: '4. Output (Emerald)' },
        code: `let a = 35, s = 20, u = 31, r = 27, y = 12;
u = a + s;
s = null;
u += r + a;
s++;
console.log("Add:", s++, ++u);
console.log("2 ** y:", 2 ** y);`,
        lineBlocks: [0, 1, 0, 1, 2, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize a=35, s=20, u=31, r=27, y=12', vars: { a: 35, s: 20, u: 31 }, ui: [{ label: 'Initial Vars', value: 'a=35, s=20, u=31', block: 0 }], console: [] },
          { line: 2, nextLine: 4, block: 1, note: 'u = 35 + 20 = 55', vars: { u: 55 }, ui: [{ label: 'u = a + s', value: '55', block: 1 }], console: [] },
          { line: 4, nextLine: 5, block: 1, note: 's = null; u += 27 + 35 -> u = 117', vars: { s: 'null', u: 117 }, ui: [{ label: 'Compound +=', value: 'u = 117', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 2, note: 's++ coerces null(0) -> 1', vars: { s: 1, u: 117 }, ui: [{ label: 's++ (from null)', value: 's = 1', block: 2 }], console: [] },
          { line: 6, nextLine: 7, block: 3, note: 's++ returns 1 (then s=2), ++u increments to 118', vars: { 's++': 1, '++u': 118, s_after: 2 }, ui: [{ label: 's++ vs ++u', value: '1, 118', block: 3 }], console: ['Add: 1 118'] },
          { line: 7, nextLine: 7, block: 3, note: 'Exponentiation 2 ** 12 = 4096', vars: { '2**12': 4096 }, ui: [{ label: '2 ** 12', value: '4096', block: 3 }], console: ['Add: 1 118', '2 ** y: 4096'] }
        ]
      },
      {
        label: '2. Logical & Ternary',
        title: 'Comparison, && and Ternary Evaluation',
        blockNames: { 0: '1. Operands (Red)', 1: '2. Arithmetic (Amber)', 2: '3. Logical/Ternary (Sky)', 3: '4. Output (Emerald)' },
        code: `let a = 20, b = 6;
let sum = a + b;
let mod = a % b;
let isGreater = a > b && b > 0;
let label = a >= 18 ? "Adult" : "Minor";
console.log("Sum:", sum, "Mod:", mod, isGreater, label);`,
        lineBlocks: [0, 1, 1, 2, 2, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize a = 20, b = 6', vars: { a: 20, b: 6 }, ui: [{ label: 'Operands', value: 'a=20, b=6', block: 0 }], console: [] },
          { line: 3, nextLine: 4, block: 1, note: 'sum = 26, mod = 20 % 6 = 2', vars: { sum: 26, mod: 2 }, ui: [{ label: 'Sum & Mod', value: '26 & 2', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 2, note: 'isGreater = true, label = "Adult"', vars: { isGreater: true, label: 'Adult' }, ui: [{ label: 'Ternary Result', value: '"Adult"', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Print expression results', vars: { sum: 26, mod: 2, label: 'Adult' }, ui: [{ label: 'Final Output', value: '26 | 2 | true | Adult', block: 3 }], console: ['Sum: 26 Mod: 2 true Adult'] }
        ]
      }
    ]
  },
  4: {
    title: 'Day 4: Conditions & Control Statements Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Voter Age & Even/Odd',
        title: 'if / else Eligibility & Modulo Check',
        blockNames: { 0: '1. Inputs (Red)', 1: '2. Age Check (Amber)', 2: '3. Even/Odd Check (Sky)', 3: '4. Output (Emerald)' },
        code: `let age = 18;
if (age >= 18) {
  console.log("Eligible for Voter ID:", age);
} else {
  console.log("Not Eligible");
}
let a = 15;
console.log(a % 2 === 0 ? "Even" : "Odd");`,
        lineBlocks: [0, 1, 3, 1, 3, 1, 0, 2],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Set age = 18', vars: { age: 18 }, ui: [{ label: 'Voter Age', value: '18', block: 0 }], console: [] },
          { line: 3, nextLine: 7, block: 1, note: '18 >= 18 is TRUE -> Eligible for Voter ID', vars: { age: 18, eligible: true }, ui: [{ label: 'Voter Check', value: 'Eligible', block: 3 }], console: ['Eligible for Voter ID: 18'] },
          { line: 8, nextLine: 8, block: 2, note: '15 % 2 === 0 is FALSE -> Odd', vars: { a: 15, parity: 'Odd' }, ui: [{ label: '15 % 2', value: 'Odd', block: 3 }], console: ['Eligible for Voter ID: 18', 'Odd'] }
        ]
      },
      {
        label: '2. Mark Grade (if / else if)',
        title: 'Multi-Tier Grade Branching',
        blockNames: { 0: '1. Input Mark (Red)', 1: '2. Tier Checks (Amber)', 2: '3. Fallback Else (Sky)', 3: '4. Output (Emerald)' },
        code: `let mark = 28;
if (mark >= 90 && mark <= 100) {
  console.log("Grade: A+");
} else if (mark >= 75) {
  console.log("Grade: A");
} else if (mark >= 35) {
  console.log("Grade: Pass");
} else {
  console.log("Mark:", mark, "-> You Are Fail");
}`,
        lineBlocks: [0, 1, 3, 1, 3, 1, 3, 2, 3, 2],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize mark = 28', vars: { mark: 28 }, ui: [{ label: 'Student Mark', value: '28', block: 0 }], console: [] },
          { line: 2, nextLine: 4, block: 1, note: '28 >= 90 is FALSE -> skip A+', vars: { mark: 28 }, ui: [{ label: 'Check A+ (>=90)', value: 'FALSE', block: 1 }], console: [] },
          { line: 4, nextLine: 6, block: 1, note: '28 >= 75 is FALSE -> skip A', vars: { mark: 28 }, ui: [{ label: 'Check A (>=75)', value: 'FALSE', block: 1 }], console: [] },
          { line: 6, nextLine: 9, block: 1, note: '28 >= 35 is FALSE -> enter else', vars: { mark: 28 }, ui: [{ label: 'Check Pass (>=35)', value: 'FALSE', block: 1 }], console: [] },
          { line: 9, nextLine: 9, block: 3, note: 'Execute else branch: You Are Fail', vars: { mark: 28, result: 'Fail' }, ui: [{ label: 'Final Decision', value: 'You Are Fail', block: 3 }], console: ['Mark: 28 -> You Are Fail'] }
        ]
      },
      {
        label: '3. Switch & Type Coercion',
        title: 'switch(days) & == Coercion',
        blockNames: { 0: '1. Setup Vars (Red)', 1: '2. Switch Match (Amber)', 2: '3. Coercion Check (Sky)', 3: '4. Output (Emerald)', 4: '5. break (Violet)' },
        code: `let days = 1;
switch (days) {
  case 1: console.log("This is a Sunday"); break;
  case 2: console.log("This is a Monday"); break;
}
let g = "0", f = 0;
console.log("g == f:", g == f);`,
        lineBlocks: [0, 1, 3, 1, 1, 0, 2],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Set days = 1', vars: { days: 1 }, ui: [{ label: 'days = 1', value: 'Switch Input', block: 0 }], console: [] },
          { line: 3, nextLine: 6, block: 4, note: 'case 1 matches! Print Sunday and break', vars: { days: 1, matched: 'Sunday' }, ui: [{ label: 'case 1 Matched', value: 'Sunday (break)', block: 3 }], console: ['This is a Sunday'] },
          { line: 7, nextLine: 7, block: 3, note: 'Loose == coerces "0" to 0 -> true', vars: { g: '"0"', f: 0, 'g == f': true }, ui: [{ label: '"0" == 0', value: 'true', block: 3 }], console: ['This is a Sunday', 'g == f: true'] }
        ]
      }
    ]
  },
  5: {
    title: 'Day 5: While Loop, For Loop & Factorials Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. While Loop Factorial (7!)',
        title: 'while (no > 1) Factorial Calculation',
        blockNames: { 0: '1. Init no & fact (Red)', 1: '2. while(no > 1) (Amber)', 2: '3. Multiply *= (Sky)', 3: '4. Output (Emerald)', 4: '5. no-- (Violet)' },
        code: `let no = 7;
let fact = no;
while (no > 1) {
  no--;
  fact = fact * no;
}
console.log("Factorial (7!):", fact);`,
        lineBlocks: [0, 0, 1, 4, 2, 1, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Start with no = 7, fact = 7', vars: { no: 7, fact: 7 }, ui: [{ label: 'Initial', value: 'no=7, fact=7', block: 0 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'no-- -> 6, fact = 7 * 6 = 42', vars: { no: 6, fact: 42 }, ui: [{ label: '7 * 6', value: 'fact = 42', block: 2 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'no-- -> 5, fact = 42 * 5 = 210', vars: { no: 5, fact: 210 }, ui: [{ label: '42 * 5', value: 'fact = 210', block: 2 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'no-- -> 4 -> 3 -> 2 -> 1, fact = 5040', vars: { no: 1, fact: 5040 }, ui: [{ label: 'Loop Complete', value: 'fact = 5040', block: 4 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'no > 1 is FALSE -> print Factorial (7!): 5040', vars: { no: 1, fact: 5040 }, ui: [{ label: '7! Result', value: '5040', block: 3 }], console: ['Factorial (7!): 5040'] }
        ]
      },
      {
        label: '2. For Loop Factorial (6!)',
        title: 'for (let i = 1; i <= num; i++) Factorial',
        blockNames: { 0: '1. Init factorial=1 (Red)', 1: '2. for Loop (Amber)', 2: '3. Multiply *= i (Sky)', 3: '4. Output (Emerald)' },
        code: `let num = 6;
let factorial = 1;
for (let i = 1; i <= num; i++) {
  factorial = factorial * i;
}
console.log("Factorial (6!):", factorial);`,
        lineBlocks: [0, 0, 1, 2, 1, 3],
        steps: [
          { line: 2, nextLine: 3, block: 0, note: 'Initialize num = 6, factorial = 1', vars: { num: 6, factorial: 1 }, ui: [{ label: 'Init', value: 'factorial = 1', block: 0 }], console: [] },
          { line: 4, nextLine: 3, block: 2, note: 'i=1..3: 1 -> 2 -> 6', vars: { i: 3, factorial: 6 }, ui: [{ label: 'i = 3', value: 'factorial = 6', block: 2 }], console: [] },
          { line: 4, nextLine: 3, block: 2, note: 'i=4..5: 24 -> 120', vars: { i: 5, factorial: 120 }, ui: [{ label: 'i = 5', value: 'factorial = 120', block: 2 }], console: [] },
          { line: 4, nextLine: 6, block: 2, note: 'i=6: 120 * 6 = 720', vars: { i: 6, factorial: 720 }, ui: [{ label: 'i = 6', value: 'factorial = 720', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Print Factorial (6!): 720', vars: { factorial: 720 }, ui: [{ label: '6! Result', value: '720', block: 3 }], console: ['Factorial (6!): 720'] }
        ]
      }
    ]
  },
  6: {
    title: 'Day 6: Algorithmic Looping, Digit Math & String Search',
    language: 'js',
    tasks: [
      {
        label: '1. Digit Sum (458)',
        title: 'Modulo Digit Math Loop',
        blockNames: { 0: '1. Init Sum (Red)', 1: '2. while(num > 0) (Amber)', 2: '3. Extract % 10 (Sky)', 3: '4. Output (Emerald)', 4: '5. Floor / 10 (Violet)' },
        code: `let num = 458;
let sum = 0;
while (num > 0) {
  let digit = num % 10;
  sum += digit;
  num = Math.floor(num / 10);
}
console.log("Digit Sum:", sum);`,
        lineBlocks: [0, 0, 1, 2, 2, 4, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'num = 458, sum = 0', vars: { num: 458, sum: 0 }, ui: [{ label: 'Input Number', value: '458', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: '458 % 10 = 8 -> sum = 8, num = 45', vars: { num: 45, digit: 8, sum: 8 }, ui: [{ label: 'Digit 1', value: '8 (sum=8)', block: 2 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: '45 % 10 = 5 -> sum = 13, num = 4', vars: { num: 4, digit: 5, sum: 13 }, ui: [{ label: 'Digit 2', value: '5 (sum=13)', block: 2 }], console: [] },
          { line: 4, nextLine: 6, block: 4, note: '4 % 10 = 4 -> sum = 17, num = 0', vars: { num: 0, digit: 4, sum: 17 }, ui: [{ label: 'Digit 3', value: '4 (sum=17)', block: 4 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Print Digit Sum: 17', vars: { sum: 17 }, ui: [{ label: 'Total Digit Sum', sub: '4 + 5 + 8', value: '17', block: 3 }], console: ['Digit Sum: 17'] }
        ]
      },
      {
        label: '2. Search Char & Array',
        title: 'Linear Search with break',
        blockNames: { 0: '1. Setup Data (Red)', 1: '2. Loop Scan (Amber)', 2: '3. Match & break (Sky)', 3: '4. Output (Emerald)' },
        code: `let word = "Agreement";
let find = "m";
for (let i = 0; i < word.length; i++) {
  if (word[i] === find) {
    console.log(find, "found at index:", i);
    break;
  }
}`,
        lineBlocks: [0, 0, 1, 2, 3, 2, 1, 0],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Search "m" inside "Agreement"', vars: { word: '"Agreement"', find: '"m"' }, ui: [{ label: 'Target', value: '"m" in "Agreement"', block: 0 }], console: [] },
          { line: 4, nextLine: 3, block: 1, note: 'i=0..4 (A, g, r, e, e): no match yet', vars: { i: 4, char: "'e'" }, ui: [{ label: 'Scanning', value: 'index 0..4', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 3, note: 'i=5: word[5] === "m" -> Match! Print and break', vars: { i: 5, char: "'m'" }, ui: [{ label: 'Found "m"', value: 'index 5', block: 3 }], console: ['m found at index: 5'] }
        ]
      },
      {
        label: '3. Count Digits & Even Sum',
        title: 'Loop Counting & Accumulating Sum',
        blockNames: { 0: '1. Init Counters (Red)', 1: '2. Digit Loop (Amber)', 2: '3. Even Sum Loop (Sky)', 3: '4. Output (Emerald)' },
        code: `let n = 85256, digits = 0;
for (; n > 0; n = Math.floor(n / 10)) digits++;
let evenSum = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) evenSum += i;
}
console.log("Digits:", digits, "| Even Sum (1-10):", evenSum);`,
        lineBlocks: [0, 1, 0, 2, 2, 2, 3],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'Count digits of 85256 -> 5 digits', vars: { digits: 5 }, ui: [{ label: 'Digit Count', value: '5', block: 1 }], console: [] },
          { line: 5, nextLine: 7, block: 2, note: 'Sum even numbers 2+4+6+8+10 = 30', vars: { evenSum: 30 }, ui: [{ label: 'Even Sum', value: '30', block: 2 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'Print both totals', vars: { digits: 5, evenSum: 30 }, ui: [{ label: 'Summary', value: 'Digits: 5 | Even: 30', block: 3 }], console: ['Digits: 5 | Even Sum (1-10): 30'] }
        ]
      }
    ]
  },
  7: {
    title: 'Day 7: Reverse Number, Front Digits & Object Access Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Reverse Number Loop',
        title: 'Digit Reversal Algorithm (649 -> 946)',
        blockNames: { 0: '1. Init rev=0 (Red)', 1: '2. while(num>0) (Amber)', 2: '3. Shift *10 + d (Sky)', 3: '4. Output (Emerald)' },
        code: `let num = 649;
let rev = 0;
while (num > 0) {
  let d = num % 10;
  rev = rev * 10 + d;
  num = Math.floor(num / 10);
}
console.log("Reversed:", rev);`,
        lineBlocks: [0, 0, 1, 2, 2, 2, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Input num = 649, rev = 0', vars: { num: 649, rev: 0 }, ui: [{ label: 'Original', value: '649', block: 0 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'd = 9 -> rev = 0*10 + 9 = 9, num = 64', vars: { d: 9, rev: 9, num: 64 }, ui: [{ label: 'Step 1', value: 'rev = 9', block: 2 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'd = 4 -> rev = 9*10 + 4 = 94, num = 6', vars: { d: 4, rev: 94, num: 6 }, ui: [{ label: 'Step 2', value: 'rev = 94', block: 2 }], console: [] },
          { line: 5, nextLine: 8, block: 2, note: 'd = 6 -> rev = 94*10 + 6 = 946, num = 0', vars: { d: 6, rev: 946, num: 0 }, ui: [{ label: 'Step 3', value: 'rev = 946', block: 2 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Loop finishes -> Reversed: 946', vars: { rev: 946 }, ui: [{ label: 'Reversed Number', value: '946', block: 3 }], console: ['Reversed: 946'] }
        ]
      },
      {
        label: '2. Front Digit Split',
        title: 'Forward Digit Extraction via String',
        blockNames: { 0: '1. Convert String (Red)', 1: '2. for Loop (Amber)', 2: '3. Append Digit (Sky)', 3: '4. Output (Emerald)' },
        code: `let numStr = String(1945);
let digits = [];
for (let i = 0; i < numStr.length; i++) {
  digits.push(numStr[i]);
}
console.log("Front Digits:", digits.join(" -> "));`,
        lineBlocks: [0, 0, 1, 2, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Convert 1945 to "1945"', vars: { numStr: '"1945"' }, ui: [{ label: 'Stringified', value: '"1945"', block: 0 }], console: [] },
          { line: 4, nextLine: 3, block: 2, note: 'Collect digits left-to-right: 1, 9, 4, 5', vars: { digits: '["1","9","4","5"]' }, ui: [{ label: 'Collected', value: '1, 9, 4, 5', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Print front order', vars: { output: '1 -> 9 -> 4 -> 5' }, ui: [{ label: 'Front Order', value: '1 -> 9 -> 4 -> 5', block: 3 }], console: ['Front Digits: 1 -> 9 -> 4 -> 5'] }
        ]
      },
      {
        label: '3. Nested Object & Array',
        title: 'Accessing Array Length & Nested Object Keys',
        blockNames: { 0: '1. Non-Primitive (Red)', 1: '2. Read Array (Amber)', 2: '3. Nested Property (Sky)', 3: '4. Output (Emerald)' },
        code: `const fruits = ["Apple", "Mango", "Orange"];
const student = {
  name: "Surya",
  grade: "A+",
  from: { name: "Tenkasi" }
};
console.log("Fruits:", fruits.length, "| City:", student.from.name);`,
        lineBlocks: [0, 0, 0, 0, 0, 0, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Create fruits array (length 3)', vars: { 'fruits.length': 3 }, ui: [{ label: 'Array', value: '3 items', block: 1 }], console: [] },
          { line: 5, nextLine: 7, block: 2, note: 'Access nested property student.from.name -> "Tenkasi"', vars: { 'student.from.name': 'Tenkasi' }, ui: [{ label: 'Nested Key', value: 'Tenkasi', block: 2 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'Print array length and nested city', vars: { fruits: 3, city: 'Tenkasi' }, ui: [{ label: 'Result', value: '3 | Tenkasi', block: 3 }], console: ['Fruits: 3 | City: Tenkasi'] }
        ]
      }
    ]
  },
  8: {
    title: 'Day 8: Arrays, Objects & Arrow Functions Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Mark > 80 Filter',
        title: 'Array of Objects Traversal & Filter',
        blockNames: { 0: '1. Array Data (Red)', 1: '2. For Loop (Amber)', 2: '3. Condition Check (Sky)', 3: '4. Filtered UI (Emerald)' },
        code: `const students = [
  { name: "Surya", mark: 98 },
  { name: "Karthi", mark: 76 },
  { name: "Divya", mark: 95 }
];
for (let i = 0; i < students.length; i++) {
  if (students[i].mark > 80) {
    console.log(students[i].name + ": " + students[i].mark);
  }
}`,
        lineBlocks: [0, 0, 0, 0, 0, 1, 2, 3, 2, 1],
        steps: [
          { line: 1, nextLine: 6, block: 0, note: 'Initialize array of 3 student objects', vars: { len: 3 }, ui: [{ label: 'Roster Loaded', value: '3 students', block: 0 }], console: [] },
          { line: 8, nextLine: 6, block: 3, note: 'i=0: Surya (98 > 80) -> PASS & log!', vars: { i: 0, name: 'Surya', mark: 98 }, ui: [{ label: 'Surya (98)', sub: '98 > 80 TRUE', value: 'PASSED', block: 3 }], console: ['Surya: 98'] },
          { line: 7, nextLine: 6, block: 2, note: 'i=1: Karthi (76 > 80) -> FALSE, skipped', vars: { i: 1, name: 'Karthi', mark: 76 }, ui: [{ label: 'Surya (98)', value: 'PASSED', block: 3 }, { label: 'Karthi (76)', sub: '76 > 80 FALSE', value: 'SKIPPED', block: 1 }], console: ['Surya: 98'] },
          { line: 8, nextLine: 10, block: 3, note: 'i=2: Divya (95 > 80) -> PASS & log!', vars: { i: 2, name: 'Divya', mark: 95 }, ui: [{ label: 'Surya (98)', value: 'PASSED', block: 3 }, { label: 'Divya (95)', value: 'PASSED', block: 3 }], console: ['Surya: 98', 'Divya: 95'] }
        ]
      },
      {
        label: '2. Even Filter & Arrow Fn',
        title: 'Filter Even Numbers & Arrow Sum',
        blockNames: { 0: '1. Array & Fn (Red)', 1: '2. Loop Even (Amber)', 2: '3. Arrow Call (Sky)', 3: '4. Output (Emerald)' },
        code: `const nums = [11, 24, 37, 42, 50];
const evens = [];
for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) evens.push(nums[i]);
}
const add = (x, y) => x + y;
console.log("Evens:", evens, "| Sum:", add(24, 42));`,
        lineBlocks: [0, 0, 1, 1, 1, 2, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'nums = [11, 24, 37, 42, 50]', vars: { nums: '[11,24,37,42,50]' }, ui: [{ label: 'Input Array', value: '5 numbers', block: 0 }], console: [] },
          { line: 4, nextLine: 6, block: 1, note: 'Collect evens: [24, 42, 50]', vars: { evens: '[24, 42, 50]' }, ui: [{ label: 'Evens Found', value: '[24, 42, 50]', block: 1 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'add(24, 42) returns 66 -> log results', vars: { evens: '[24, 42, 50]', sum: 66 }, ui: [{ label: 'Arrow Sum', value: '66', block: 3 }], console: ['Evens: [24, 42, 50] | Sum: 66'] }
        ]
      }
    ]
  },
  9: {
    title: 'Day 9: Functions, Scopes & Hoisting Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Scope Chain & Hoisting',
        title: 'Global vs Function vs Block Scope',
        blockNames: { 0: '1. Global & Hoist (Red)', 1: '2. Function Call (Amber)', 2: '3. Block Scope (Sky)', 3: '4. Output (Emerald)' },
        code: `greet(); // Hoisted function declaration!
var globalMsg = "Global";
function greet() {
  let localVar = "Function Scope";
  if (true) {
    const blockVar = "Block Scope";
    console.log(globalMsg, "|", localVar, "|", blockVar);
  }
}`,
        lineBlocks: [1, 0, 1, 2, 2, 2, 3, 2, 1],
        steps: [
          { line: 1, nextLine: 3, block: 1, note: 'Function greet() is hoisted before line 1 runs!', vars: { phase: 'Creation -> Execution' }, ui: [{ label: 'Hoisting Phase', sub: 'greet() hoisted to top of scope', value: 'Ready', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: 'Enter greet() -> allocate localVar inside function frame', vars: { localVar: 'Function Scope', globalMsg: 'undefined' }, ui: [{ label: 'Function Frame', value: 'localVar created', block: 1 }], console: [] },
          { line: 6, nextLine: 7, block: 2, note: 'Enter if-block -> const blockVar scoped strictly to { }', vars: { localVar: 'Function Scope', blockVar: 'Block Scope' }, ui: [{ label: 'Block Frame', value: 'blockVar created', block: 2 }], console: [] },
          { line: 7, nextLine: 9, block: 3, note: 'Log resolves scope chain outward: block -> function -> global', vars: { resolved: '3 scopes' }, ui: [{ label: 'Scope Chain Resolved', value: '3 Levels', block: 3 }], console: ['undefined | Function Scope | Block Scope'] }
        ]
      },
      {
        label: '2. Parameters & Loop Fn',
        title: 'Function Returning Loop Sum',
        blockNames: { 0: '1. Function Def (Red)', 1: '2. Loop Accumulate (Amber)', 2: '3. Return Value (Sky)', 3: '4. Output (Emerald)' },
        code: `function sumUpTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
console.log("Sum 1..5:", sumUpTo(5));`,
        lineBlocks: [0, 0, 1, 1, 1, 2, 0, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Invoke sumUpTo(5)', vars: { n: 5, total: 0 }, ui: [{ label: 'Call sumUpTo(5)', value: 'total = 0', block: 0 }], console: [] },
          { line: 4, nextLine: 6, block: 1, note: 'Loop i=1..5 accumulates 1+2+3+4+5 = 15', vars: { i: 5, total: 15 }, ui: [{ label: 'Accumulated', value: 'total = 15', block: 1 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Return 15 and print to console', vars: { returned: 15 }, ui: [{ label: 'Returned Sum', value: '15', block: 3 }], console: ['Sum 1..5: 15'] }
        ]
      }
    ]
  },
  10: {
    title: 'Day 10: ES6+ Features Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Destructuring & Spread',
        title: 'ES6 Unpacking & Array Merging',
        blockNames: { 0: '1. Source Data (Red)', 1: '2. Destructure (Amber)', 2: '3. Spread ... (Sky)', 3: '4. Output (Emerald)' },
        code: `const user = { name: "Surya", age: 21, course: "AI" };
const { name, course } = user;
const a = [1, 2, 3], b = [4, 5];
const merged = [...a, ...b];
console.log(name, course, merged);`,
        lineBlocks: [0, 1, 0, 2, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Create object user with 3 keys', vars: { name: 'Surya', age: 21, course: 'AI' }, ui: [{ label: 'user Object', value: '{name, age, course}', block: 0 }], console: [] },
          { line: 2, nextLine: 4, block: 1, note: 'Destructure name="Surya" & course="AI"', vars: { name: 'Surya', course: 'AI' }, ui: [{ label: 'Unpacked Vars', value: 'Surya | AI', block: 1 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: 'Spread [...a, ...b] creates [1, 2, 3, 4, 5]', vars: { merged: '[1,2,3,4,5]' }, ui: [{ label: 'Spread Merged', value: '[1, 2, 3, 4, 5]', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Log destructured values and merged array', vars: { name: 'Surya', merged: '[1,2,3,4,5]' }, ui: [{ label: 'ES6 Output', value: 'Surya AI [1..5]', block: 3 }], console: ['Surya AI [1, 2, 3, 4, 5]'] }
        ]
      },
      {
        label: '2. ?. & ?? + Template Literal',
        title: 'Optional Chaining, Nullish Coalescing & Shorthand',
        blockNames: { 0: '1. Shorthand Obj (Red)', 1: '2. ?. & ?? Check (Amber)', 2: '3. Template String (Sky)', 3: '4. Output (Emerald)' },
        code: `const name = "Ravi", age = 25;
const student = { name, age };
const city = student?.city ?? "City Not Available";
const msg = \`\${student.name} (\${student.age}) - \${city}\`;
console.log(msg);`,
        lineBlocks: [0, 0, 1, 2, 3],
        steps: [
          { line: 2, nextLine: 3, block: 0, note: 'Object shorthand { name, age } -> { name: "Ravi", age: 25 }', vars: { student: '{Ravi, 25}' }, ui: [{ label: 'Shorthand Object', value: 'Ravi, 25', block: 0 }], console: [] },
          { line: 3, nextLine: 4, block: 1, note: 'student?.city is undefined -> ?? falls back to "City Not Available"', vars: { city: 'City Not Available' }, ui: [{ label: 'Nullish Fallback', value: 'City Not Available', block: 1 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Print formatted template literal', vars: { msg: 'Ravi (25) - City Not Available' }, ui: [{ label: 'Template Output', value: 'Ravi (25)', block: 3 }], console: ['Ravi (25) - City Not Available'] }
        ]
      }
    ]
  },
  12: {
    title: 'Day 12: Callbacks, Closures & Array Mutators Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Closure Counter',
        title: 'Lexical State Retention Across Calls',
        blockNames: { 0: '1. Outer Factory (Red)', 1: '2. Inner Closure (Amber)', 2: '3. Call counter() (Sky)', 3: '4. Output (Emerald)' },
        code: `function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`,
        lineBlocks: [0, 0, 1, 1, 1, 1, 0, 2, 3, 3],
        steps: [
          { line: 8, nextLine: 2, block: 0, note: 'createCounter() initializes private count = 0 and returns inner fn', vars: { count: 0 }, ui: [{ label: 'Closure Created', sub: 'count=0 captured in lexical scope', value: 'count = 0', block: 0 }], console: [] },
          { line: 9, nextLine: 4, block: 2, note: '1st counter() call: count++ -> 1', vars: { count: 1, returned: 1 }, ui: [{ label: '1st Call', value: 'count -> 1', block: 1 }], console: ['1'] },
          { line: 10, nextLine: 4, block: 3, note: '2nd counter() call remembers count=1 -> increments to 2!', vars: { count: 2, returned: 2 }, ui: [{ label: '2nd Call', sub: 'Private state preserved!', value: 'count -> 2', block: 3 }], console: ['1', '2'] }
        ]
      },
      {
        label: '2. Callback Pattern',
        title: 'Passing Function as Callback Argument',
        blockNames: { 0: '1. Callback Def (Red)', 1: '2. processNumber (Amber)', 2: '3. Invoke Callback (Sky)', 3: '4. Output (Emerald)' },
        code: `function processNumber(num, callback) {
  let result = num * 2;
  callback(result);
}
function displayResult(res) {
  console.log("Processed via callback:", res);
}
processNumber(10, displayResult);`,
        lineBlocks: [1, 1, 2, 1, 0, 3, 0, 2],
        steps: [
          { line: 8, nextLine: 2, block: 1, note: 'Call processNumber(10, displayResult)', vars: { num: 10 }, ui: [{ label: 'Input', value: 'num = 10', block: 1 }], console: [] },
          { line: 3, nextLine: 6, block: 2, note: 'result = 20, invoke callback(20)', vars: { result: 20 }, ui: [{ label: 'Callback Triggered', value: 'res = 20', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'displayResult logs 20', vars: { res: 20 }, ui: [{ label: 'Callback Output', value: '20', block: 3 }], console: ['Processed via callback: 20'] }
        ]
      },
      {
        label: '3. Mutators & Concat',
        title: 'push, pop, unshift, shift & concat',
        blockNames: { 0: '1. Base Array (Red)', 1: '2. push / pop (Amber)', 2: '3. concat() (Sky)', 3: '4. Output (Emerald)' },
        code: `let fruits = ["Apple", "Mango"];
fruits.push("Pineapple");
let popped = fruits.pop();
const basket = fruits.concat(["Carrot", "Potato"]);
console.log("Popped:", popped, "| Basket:", basket);`,
        lineBlocks: [0, 1, 1, 2, 3],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'push("Pineapple") -> ["Apple", "Mango", "Pineapple"]', vars: { len: 3 }, ui: [{ label: 'After push', value: '3 items', block: 1 }], console: [] },
          { line: 3, nextLine: 4, block: 1, note: 'pop() removes "Pineapple"', vars: { popped: 'Pineapple' }, ui: [{ label: 'Popped', value: '"Pineapple"', block: 1 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'concat merges fruits + veggies without mutating fruits', vars: { basketLen: 4 }, ui: [{ label: 'Combined Basket', value: '4 items', block: 3 }], console: ['Popped: Pineapple | Basket: ["Apple", "Mango", "Carrot", "Potato"]'] }
        ]
      }
    ]
  },
  13: {
    title: 'Day 13: Array Methods & HOAM (map / forEach) Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. push, pop & map()',
        title: 'Mutating vs Transforming Arrays',
        blockNames: { 0: '1. Initial Array (Red)', 1: '2. Mutate push/pop (Amber)', 2: '3. HOAM map() (Sky)', 3: '4. Output (Emerald)' },
        code: `let nums = [10, 20, 30];
nums.push(40);
let popped = nums.pop();
let doubled = nums.map(n => n * 2);
console.log("Popped:", popped, "| Doubled:", doubled);`,
        lineBlocks: [0, 1, 1, 2, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize nums = [10, 20, 30]', vars: { nums: '[10, 20, 30]' }, ui: [{ label: 'Initial Array', value: '[10, 20, 30]', block: 0 }], console: [] },
          { line: 2, nextLine: 3, block: 1, note: 'push(40) appends 40 -> [10, 20, 30, 40]', vars: { nums: '[10, 20, 30, 40]' }, ui: [{ label: 'After push(40)', value: '[10, 20, 30, 40]', block: 1 }], console: [] },
          { line: 3, nextLine: 4, block: 1, note: 'pop() removes & returns 40 -> [10, 20, 30]', vars: { popped: 40, nums: '[10, 20, 30]' }, ui: [{ label: 'After pop()', value: 'Removed: 40', block: 1 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: 'map(n => n * 2) creates new array [20, 40, 60]', vars: { doubled: '[20, 40, 60]' }, ui: [{ label: 'map() Result', value: '[20, 40, 60]', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Log popped item and mapped array', vars: { popped: 40, doubled: '[20, 40, 60]' }, ui: [{ label: 'Final State', value: '[20, 40, 60]', block: 3 }], console: ['Popped: 40 | Doubled: [20, 40, 60]'] }
        ]
      },
      {
        label: '2. shift, unshift & forEach',
        title: 'Queue Front Edits & forEach Iteration',
        blockNames: { 0: '1. Initial Cities (Red)', 1: '2. shift/unshift (Amber)', 2: '3. forEach() (Sky)', 3: '4. Output (Emerald)' },
        code: `let cities = ["Chennai", "Mumbai", "Delhi"];
let removed = cities.shift();
cities.unshift("Coimbatore");
cities.forEach((c, idx) => {
  console.log((idx + 1) + ". " + c);
});`,
        lineBlocks: [0, 1, 1, 2, 3, 2],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'shift() removes "Chennai" from front', vars: { removed: 'Chennai', cities: '["Mumbai","Delhi"]' }, ui: [{ label: 'shift()', value: 'Removed: Chennai', block: 1 }], console: [] },
          { line: 3, nextLine: 4, block: 1, note: 'unshift("Coimbatore") inserts at index 0', vars: { cities: '["Coimbatore","Mumbai","Delhi"]' }, ui: [{ label: 'unshift()', value: 'Coimbatore first', block: 1 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'forEach logs numbered cities', vars: { count: 3 }, ui: [{ label: 'forEach Done', value: '3 items logged', block: 3 }], console: ['1. Coimbatore', '2. Mumbai', '3. Delhi'] }
        ]
      }
    ]
  },
  14: {
    title: 'Day 14: Array Cubes, Duplicates & Student Filter Live Trace',
    language: 'js',
    tasks: [
      {
        label: '1. Find Duplicates (Nested Loop)',
        title: 'Comparing i vs j Pairs',
        blockNames: { 0: '1. Input Array (Red)', 1: '2. Outer i (Amber)', 2: '3. Compare arr[i]==arr[j] (Sky)', 3: '4. Found Duplicate (Emerald)' },
        code: `let arr = [4, 2, 7, 2, 4, 9];
let dups = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j] && !dups.includes(arr[i])) {
      dups.push(arr[i]);
    }
  }
}
console.log("Duplicates:", dups);`,
        lineBlocks: [0, 0, 1, 2, 2, 3, 2, 2, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Input array [4, 2, 7, 2, 4, 9], dups = []', vars: { len: 6, dups: '[]' }, ui: [{ label: 'Array', value: '[4, 2, 7, 2, 4, 9]', block: 0 }], console: [] },
          { line: 6, nextLine: 3, block: 3, note: 'i=0, j=4: arr[0]==arr[4] (4 === 4) -> push 4!', vars: { i: 0, j: 4, match: 4, dups: '[4]' }, ui: [{ label: 'Match at [0] & [4]', value: 'dups = [4]', block: 3 }], console: [] },
          { line: 6, nextLine: 3, block: 3, note: 'i=1, j=3: arr[1]==arr[3] (2 === 2) -> push 2!', vars: { i: 1, j: 3, match: 2, dups: '[4, 2]' }, ui: [{ label: 'Match at [1] & [3]', value: 'dups = [4, 2]', block: 3 }], console: [] },
          { line: 10, nextLine: 10, block: 3, note: 'Scan complete -> print Duplicates: [4, 2]', vars: { dups: '[4, 2]' }, ui: [{ label: 'Duplicates Found', value: '[4, 2]', block: 3 }], console: ['Duplicates: [4, 2]'] }
        ]
      },
      {
        label: '2. Cube Array & Filter > 75',
        title: 'Cube Transform & Ternary Discount',
        blockNames: { 0: '1. Source Data (Red)', 1: '2. Cube Loop (Amber)', 2: '3. Filter & Ternary (Sky)', 3: '4. Output (Emerald)' },
        code: `const num = [11, 5, 8];
let cubes = [];
for (let s = 0; s < num.length; s++) {
  cubes.push(num[s] * num[s] * num[s]);
}
let price = 1487;
const discount = price > 1000 ? price / 10 : price / 5;
console.log("Cubes:", cubes, "| Discount:", discount.toFixed(1));`,
        lineBlocks: [0, 0, 1, 1, 1, 0, 2, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Input num = [11, 5, 8]', vars: { num: '[11, 5, 8]' }, ui: [{ label: 'Input', value: '[11, 5, 8]', block: 0 }], console: [] },
          { line: 4, nextLine: 6, block: 1, note: 'Compute cubes -> [1331, 125, 512]', vars: { cubes: '[1331, 125, 512]' }, ui: [{ label: 'Cubes', value: '[1331, 125, 512]', block: 1 }], console: [] },
          { line: 7, nextLine: 8, block: 2, note: '1487 > 1000 true -> discount = 1487 / 10 = 148.7', vars: { price: 1487, discount: 148.7 }, ui: [{ label: 'Discount', value: '148.7', block: 2 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Log cubes and discount', vars: { cubes: '[1331,125,512]', discount: '148.7' }, ui: [{ label: 'Final Output', value: '[1331, 125, 512] | 148.7', block: 3 }], console: ['Cubes: [1331, 125, 512] | Discount: 148.7'] }
        ]
      }
    ]
  }
};
