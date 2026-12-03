// Core Java Days 1 - 7 Live Code Reader & Execution Trace Presets
window.JAVA_LIVE_TRACES = {
  1: {
    title: 'Day 1: Variable Types Live Execution (Instance, Static & Local)',
    language: 'java',
    tasks: [
      {
        label: '1. Instance Variables (Student)',
        title: 'Student.register() — Instance State',
        blockNames: { 0: '1. Class Fields (Red)', 1: '2. Method Entry (Amber)', 2: '3. Assign this.* (Sky)', 3: '4. Output (Emerald)' },
        code: `class Student {
    String name;
    int rollNo;
    void register(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    void display() {
        System.out.println("Roll No: " + rollNo + ", Name: " + name);
    }
}`,
        lineBlocks: [0, 0, 0, 1, 2, 2, 1, 3, 3, 3, 0],
        steps: [
          { line: 2, nextLine: 4, block: 0, note: 'Allocate instance fields name & rollNo on heap for s1', vars: { obj: 's1', name: 'null', rollNo: 0 }, ui: [{ label: 'Student s1 Created', sub: 'Default JVM values', value: 'null / 0', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 1, note: 'Call s1.register("Surya", 101)', vars: { obj: 's1', paramName: 'Surya', paramRoll: 101 }, ui: [{ label: 'Call s1.register()', sub: 'Passing arguments', value: '"Surya", 101', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 2, note: 'this.name = "Surya" stored inside s1', vars: { 's1.name': 'Surya', 's1.rollNo': 0 }, ui: [{ label: 's1.name Updated', sub: 'Instance field mutated', value: '"Surya"', block: 2 }], console: [] },
          { line: 6, nextLine: 8, block: 2, note: 'this.rollNo = 101 stored inside s1', vars: { 's1.name': 'Surya', 's1.rollNo': 101 }, ui: [{ label: 's1.rollNo Updated', sub: 'Instance field mutated', value: '101', block: 2 }], console: [] },
          { line: 9, nextLine: 4, block: 3, note: 's1.display() prints independent object values', vars: { 's1.name': 'Surya', 's1.rollNo': 101, 's2.name': 'Karthik' }, ui: [{ label: 'Student s1', sub: 'Instance memory #1', value: '101 - Surya', block: 3 }, { label: 'Student s2', sub: 'Separate instance memory #2', value: '102 - Karthik', block: 3 }], console: ['Roll No: 101, Name: Surya', 'Roll No: 102, Name: Karthik'] }
        ]
      },
      {
        label: '2. Static Variable (Employee.count)',
        title: 'Employee.count — Shared Class Counter',
        blockNames: { 0: '1. Static Field (Red)', 1: '2. Register Call (Amber)', 2: '3. Instance Assign (Sky)', 3: '4. Output (Emerald)', 4: '5. count++ (Violet)' },
        code: `class Employee {
    static int count = 0;
    int id;
    String name;
    void register(int id, String name) {
        this.id = id;
        this.name = name;
        count++;
    }
    void display() {
        System.out.println("Total Employees: " + Employee.count);
    }
}`,
        lineBlocks: [0, 0, 0, 0, 1, 2, 2, 4, 1, 3, 3, 3, 0],
        steps: [
          { line: 2, nextLine: 5, block: 0, note: 'Static variable count=0 allocated once in Method Area', vars: { 'Employee.count': 0 }, ui: [{ label: 'Employee.count', sub: 'Shared across all objects', value: '0', block: 0 }], console: [] },
          { line: 5, nextLine: 6, block: 1, note: 'e1.register(101, "Anand") invoked', vars: { obj: 'e1', count: 0 }, ui: [{ label: 'Register e1', sub: 'ID 101, Anand', value: 'count = 0', block: 1 }], console: [] },
          { line: 8, nextLine: 5, block: 4, note: 'count++ increments shared counter to 1', vars: { obj: 'e1', 'Employee.count': 1 }, ui: [{ label: 'e1 Registered', sub: 'ID: 101 | Name: Anand', value: 'count -> 1', block: 4 }], console: ['ID: 101, Name: Anand'] },
          { line: 8, nextLine: 11, block: 4, note: 'After e2 ("Divya") and e3 ("Vimal"), count++ reaches 3', vars: { 'Employee.count': 3 }, ui: [{ label: 'e1: Anand', value: 'ID 101', block: 2 }, { label: 'e2: Divya', value: 'ID 102', block: 2 }, { label: 'e3: Vimal', value: 'ID 103', block: 2 }, { label: 'Shared Employee.count', sub: 'Single static copy', value: '3', block: 4 }], console: ['ID: 101, Name: Anand', 'ID: 102, Name: Divya', 'ID: 103, Name: Vimal'] },
          { line: 11, nextLine: 13, block: 3, note: 'Print final static Employee.count', vars: { 'Employee.count': 3 }, ui: [{ label: 'Total Employees Created', sub: 'Employee.count', value: '3', block: 3 }], console: ['ID: 101, Name: Anand', 'ID: 102, Name: Divya', 'ID: 103, Name: Vimal', 'Total Employees Created: 3'] }
        ]
      },
      {
        label: '3. Local Variable (ElectricityBill)',
        title: 'calculateBill(250) — Tiered Branching',
        blockNames: { 0: '1. Local Var (Red)', 1: '2. Tier Condition (Amber)', 2: '3. Slab Math (Sky)', 3: '4. Bill Output (Emerald)' },
        code: `void calculateBill(int units) {
    double bill;
    if (units <= 100) {
        bill = units * 2;
    } else if (units <= 200) {
        bill = (100 * 2) + ((units - 100) * 3);
    } else {
        bill = (100 * 2) + (100 * 3) + ((units - 200) * 5);
    }
    System.out.println("Units: " + units + " | Bill: Rs. " + bill);
}`,
        lineBlocks: [0, 0, 1, 2, 1, 2, 1, 2, 1, 3, 0],
        steps: [
          { line: 2, nextLine: 3, block: 0, note: 'Local variable bill declared on stack (units = 250)', vars: { units: 250, bill: 'uninit' }, ui: [{ label: 'Input Units', sub: 'Local parameter', value: '250 units', block: 0 }], console: [] },
          { line: 3, nextLine: 5, block: 1, note: 'Check 250 <= 100 -> false, jump to else if', vars: { units: 250, '250<=100': false }, ui: [{ label: 'Slab 1 (<=100)', sub: '250 <= 100?', value: 'FALSE', block: 1 }], console: [] },
          { line: 5, nextLine: 7, block: 1, note: 'Check 250 <= 200 -> false, enter else block', vars: { units: 250, '250<=200': false }, ui: [{ label: 'Slab 2 (<=200)', sub: '250 <= 200?', value: 'FALSE', block: 1 }], console: [] },
          { line: 8, nextLine: 10, block: 2, note: 'Compute (100*2) + (100*3) + (50*5) = 750.0', vars: { units: 250, bill: 750.0 }, ui: [{ label: 'Slab 3 (>200)', sub: '200 + 300 + 250', value: 'Rs. 750.0', block: 2 }], console: [] },
          { line: 10, nextLine: 11, block: 3, note: 'Print computed local bill and destroy stack frame', vars: { units: 250, bill: 750.0 }, ui: [{ label: 'Final Electricity Bill', sub: '250 units billed', value: 'Rs. 750.0', block: 3 }], console: ['Units: 250 | Bill: Rs. 750.0'] }
        ]
      }
    ]
  },
  2: {
    title: 'Day 2: Banking Operations Live Trace (Deposit, Overdraft & PIN)',
    language: 'java',
    tasks: [
      {
        label: '1. Deposit & Overdraft Withdraw Loop',
        title: 'deposit() & withraw() Loop Guard',
        blockNames: { 0: '1. Account State (Red)', 1: '2. Overdraft Guard (Amber)', 2: '3. Update Balance (Sky)', 3: '4. Receipt Output (Emerald)', 4: '5. Loop Break (Violet)' },
        code: `private double balance = 5000;
public double deposit(double amount) {
    balance = balance + amount;
    return balance;
}
public void withraw(Scanner sc, double amount) {
    while (true) {
        if (amount <= balance && amount > 0) {
            balance = balance - amount;
            System.out.println("Remaining Balance :" + balance);
            break;
        } else {
            System.out.println("Insufficient Balance !");
            amount = sc.nextDouble();
        }
    }
}`,
        lineBlocks: [0, 0, 2, 4, 0, 1, 1, 1, 2, 3, 4, 1, 3, 2, 1, 1, 0],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Opening balance initialized to Rs. 5000', vars: { balance: 5000 }, ui: [{ label: 'Opening Balance', value: 'Rs. 5000', block: 0 }], console: [] },
          { line: 3, nextLine: 8, block: 2, note: 'deposit(2000) adds Rs. 2000 -> balance = 7000', vars: { balance: 7000, deposit: 2000 }, ui: [{ label: 'Deposit +2000', sub: '5000 + 2000', value: 'Rs. 7000', block: 2 }], console: ['Deposited: Rs. 2000 | Balance: 7000'] },
          { line: 8, nextLine: 13, block: 1, note: 'Withdraw attempt 9000: 9000 <= 7000 is FALSE', vars: { balance: 7000, amount: 9000 }, ui: [{ label: 'Withdraw Check (9000)', sub: 'Exceeds balance 7000', value: 'DENIED', block: 1 }], console: ['Deposited: Rs. 2000 | Balance: 7000'] },
          { line: 13, nextLine: 14, block: 3, note: 'Print Insufficient Balance! & prompt retry', vars: { balance: 7000, retryAmount: 1500 }, ui: [{ label: 'Overdraft Guard', sub: 'While loop retries input', value: 'Retry: 1500', block: 3 }], console: ['Deposited: Rs. 2000 | Balance: 7000', 'Insufficient Balance !'] },
          { line: 8, nextLine: 9, block: 1, note: 'Re-check 1500 <= 7000 -> TRUE!', vars: { balance: 7000, amount: 1500 }, ui: [{ label: 'Withdraw Check (1500)', sub: '1500 <= 7000', value: 'APPROVED', block: 1 }], console: ['Deposited: Rs. 2000 | Balance: 7000', 'Insufficient Balance !'] },
          { line: 9, nextLine: 10, block: 2, note: 'Deduct 1500 -> balance = 5500', vars: { balance: 5500, withdrawn: 1500 }, ui: [{ label: 'Balance Updated', value: 'Rs. 5500', block: 2 }], console: ['Deposited: Rs. 2000 | Balance: 7000', 'Insufficient Balance !'] },
          { line: 11, nextLine: 17, block: 4, note: 'Print Remaining Balance and break out of while(true)', vars: { balance: 5500, loop: 'terminated' }, ui: [{ label: 'Remaining Balance', sub: 'Loop exited via break', value: 'Rs. 5500', block: 4 }], console: ['Deposited: Rs. 2000 | Balance: 7000', 'Insufficient Balance !', 'Remaining Balance :5500.0'] }
        ]
      },
      {
        label: '2. PIN Verification Loop',
        title: 'checkBalance() — 4-Digit PIN Guard',
        blockNames: { 0: '1. Expected PIN (Red)', 1: '2. Validate PIN (Amber)', 2: '3. Re-prompt (Sky)', 3: '4. Show Balance (Emerald)', 4: '5. break (Violet)' },
        code: `private String Pin = "5542";
public void checkBalance(Scanner sc, String enterpin) {
    while (true) {
        if (!enterpin.equals(Pin) || enterpin.length() != 4) {
            System.out.println("Invalid PIN");
            enterpin = sc.nextLine();
        } else {
            System.out.println("Current Balance :" + balance);
            break;
        }
    }
}`,
        lineBlocks: [0, 1, 1, 1, 3, 2, 1, 3, 4, 1, 1, 0],
        steps: [
          { line: 1, nextLine: 4, block: 0, note: 'Stored master PIN is "5542"', vars: { Pin: '5542', enterpin: '1234' }, ui: [{ label: 'PIN Check #1', sub: 'Entered: 1234', value: 'Checking...', block: 0 }], console: [] },
          { line: 4, nextLine: 5, block: 1, note: '!"1234".equals("5542") is TRUE -> Invalid PIN branch', vars: { enterpin: '1234', valid: false }, ui: [{ label: 'PIN Mismatch', sub: '"1234" != "5542"', value: 'INVALID', block: 1 }], console: ['Invalid PIN'] },
          { line: 6, nextLine: 4, block: 2, note: 'User enters new PIN "5542"', vars: { enterpin: '5542' }, ui: [{ label: 'Retry PIN Input', value: '"5542"', block: 2 }], console: ['Invalid PIN'] },
          { line: 4, nextLine: 8, block: 1, note: '"5542".equals("5542") && length==4 -> enter else', vars: { enterpin: '5542', valid: true }, ui: [{ label: 'PIN Verified', sub: 'Matched "5542"', value: 'GRANTED', block: 1 }], console: ['Invalid PIN'] },
          { line: 8, nextLine: 9, block: 3, note: 'Display Current Balance & break loop', vars: { balance: 5500, loop: 'break' }, ui: [{ label: 'Current Balance', sub: 'Authenticated', value: 'Rs. 5500.0', block: 3 }], console: ['Invalid PIN', 'Current Balance :5500.0'] }
        ]
      }
    ]
  },
  3: {
    title: 'Day 3: Default Constructor vs Scanner Registration',
    language: 'java',
    tasks: [
      {
        label: '1. Implicit Default Values vs Registration',
        title: 'JVM Default Constructor Execution',
        blockNames: { 0: '1. Class Fields (Red)', 1: '2. new Student() (Amber)', 2: '3. Scanner Assign (Sky)', 3: '4. Display Output (Emerald)' },
        code: `class Student {
    int studentId;
    String studentName;
    String course;
    void displayDetails() {
        System.out.println(studentId + " | " + studentName + " | " + course);
    }
}
// In main():
Student defaultStudent = new Student();
defaultStudent.displayDetails();
Student reg = new Student();
reg.studentId = 101;
reg.studentName = "Surya";
reg.course = "Java Full Stack";
reg.displayDetails();`,
        lineBlocks: [0, 0, 0, 0, 3, 3, 3, 0, 0, 1, 3, 1, 2, 2, 2, 3],
        steps: [
          { line: 10, nextLine: 2, block: 1, note: 'new Student() triggers compiler-inserted default constructor', vars: { obj: 'defaultStudent' }, ui: [{ label: 'Implicit Constructor', sub: 'Inserted by javac automatically', value: 'Student()', block: 1 }], console: [] },
          { line: 2, nextLine: 11, block: 0, note: 'JVM initializes int->0, String->null, String->null', vars: { studentId: 0, studentName: 'null', course: 'null' }, ui: [{ label: 'JVM Default Values', sub: '0 / null / null', value: '0 | null | null', block: 0 }], console: [] },
          { line: 11, nextLine: 12, block: 3, note: 'defaultStudent.displayDetails() prints defaults', vars: { studentId: 0, studentName: 'null', course: 'null' }, ui: [{ label: 'Default Output', value: '0 | null | null', block: 3 }], console: ['0 | null | null'] },
          { line: 13, nextLine: 15, block: 2, note: 'Assign Scanner values to reg object fields', vars: { studentId: 101, studentName: 'Surya', course: 'Java Full Stack' }, ui: [{ label: 'Scanner Input Assigned', sub: 'ID=101, Name=Surya', value: 'Java Full Stack', block: 2 }], console: ['0 | null | null'] },
          { line: 16, nextLine: 16, block: 3, note: 'reg.displayDetails() prints registered student', vars: { studentId: 101, studentName: 'Surya', course: 'Java Full Stack' }, ui: [{ label: 'Registered Student', sub: 'ID: 101 | Surya', value: 'Java Full Stack', block: 3 }], console: ['0 | null | null', '101 | Surya | Java Full Stack'] }
        ]
      }
    ]
  },
  4: {
    title: 'Day 4: OOPs Concepts Live Execution (5 Core Scenarios)',
    language: 'java',
    tasks: [
      {
        label: '1. Polymorphism (Overload & Override)',
        title: 'Compile-Time vs Runtime Dispatch',
        blockNames: { 0: '1. Base Class (Red)', 1: '2. Subclass / @Override (Amber)', 2: '3. Dynamic Dispatch (Sky)', 3: '4. Output (Emerald)' },
        code: `class BaseEmployee {
    double salary;
    BaseEmployee(double s) { this.salary = s; }
    double calculateBonus() { return salary * 0.05; }
}
class DeveloperEmployee extends BaseEmployee {
    DeveloperEmployee(double s) { super(s); }
    @Override double calculateBonus() { return salary * 0.12; }
}
// Runtime Polymorphism:
BaseEmployee emp = new DeveloperEmployee(60000);
double bonus = emp.calculateBonus();
System.out.println("Developer Bonus: " + bonus);`,
        lineBlocks: [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 2, 2, 3],
        steps: [
          { line: 11, nextLine: 7, block: 2, note: 'BaseEmployee reference holds DeveloperEmployee(60000)', vars: { refType: 'BaseEmployee', objType: 'DeveloperEmployee' }, ui: [{ label: 'Upcasting', sub: 'BaseEmployee emp = new DeveloperEmployee()', value: '60000', block: 2 }], console: [] },
          { line: 7, nextLine: 3, block: 1, note: 'super(60000) sets salary in BaseEmployee', vars: { salary: 60000 }, ui: [{ label: 'super(60000)', sub: 'Parent constructor runs first', value: 'salary=60000', block: 0 }], console: [] },
          { line: 12, nextLine: 8, block: 2, note: 'JVM dispatches overridden calculateBonus() on DeveloperEmployee', vars: { salary: 60000, rate: '12%' }, ui: [{ label: 'Dynamic Method Dispatch', sub: 'Calls @Override in DeveloperEmployee', value: 'salary * 0.12', block: 1 }], console: [] },
          { line: 13, nextLine: 13, block: 3, note: 'Returns 7200.0 and prints Developer Bonus', vars: { bonus: 7200.0 }, ui: [{ label: 'Developer Bonus', sub: '60000 * 0.12', value: 'Rs. 7200.0', block: 3 }], console: ['Developer Bonus: 7200.0'] }
        ]
      },
      {
        label: '2. Encapsulation & Abstraction',
        title: 'BankAccount Guard & UPI Abstraction',
        blockNames: { 0: '1. Private Data (Red)', 1: '2. Guard Check (Amber)', 2: '3. Abstract Call (Sky)', 3: '4. Output (Emerald)' },
        code: `public boolean withdraw(double amount) {
    if (amount <= balance && amount > 0) {
        balance -= amount;
        System.out.println("Withdrawn: " + amount);
        return true;
    }
    return false;
}
Payment p = new UPIPayment(2500, "surya@okaxis");
p.processPayment();`,
        lineBlocks: [0, 1, 2, 3, 4, 1, 4, 0, 2, 3],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'Private balance=10000; check withdraw(2500) <= 10000', vars: { balance: 10000, amount: 2500 }, ui: [{ label: 'Encapsulation Guard', sub: '2500 <= 10000 -> TRUE', value: 'VALID', block: 1 }], console: [] },
          { line: 3, nextLine: 4, block: 2, note: 'Mutate private balance safely -> 7500', vars: { balance: 7500 }, ui: [{ label: 'Remaining Balance', value: 'Rs. 7500', block: 2 }], console: ['Withdrawn: 2500'] },
          { line: 9, nextLine: 10, block: 2, note: 'Abstract Payment reference points to UPIPayment', vars: { amount: 2500, upi: 'surya@okaxis' }, ui: [{ label: 'UPIPayment Object', sub: 'Implements abstract processPayment()', value: 'Rs. 2500', block: 2 }], console: ['Withdrawn: 2500'] },
          { line: 10, nextLine: 10, block: 3, note: 'Executes UPIPayment.processPayment()', vars: { status: 'Approved' }, ui: [{ label: '[UPI Gateway]', sub: 'surya@okaxis', value: 'Approved', block: 3 }], console: ['Withdrawn: 2500', '[UPI Gateway] Payment of Rs.2500 via surya@okaxis approved'] }
        ]
      }
    ]
  },
  5: {
    title: 'Day 5: Inheritance & super() Constructor Chaining',
    language: 'java',
    tasks: [
      {
        label: '1. super() Constructor Chain',
        title: 'Person -> UniversityStudent Constructor Order',
        blockNames: { 0: '1. Call new Subclass (Red)', 1: '2. super() Jump (Amber)', 2: '3. Parent Init (Sky)', 3: '4. Child Init (Emerald)', 4: '5. Display (Violet)' },
        code: `class Person {
    String name; int age;
    Person(String name, int age) {
        this.name = name; this.age = age;
        System.out.println("[Parent] Person: " + name);
    }
}
class UniversityStudent extends Person {
    int rollNumber;
    UniversityStudent(String name, int age, int roll) {
        super(name, age);
        this.rollNumber = roll;
        System.out.println("[Child] RollNo: " + roll);
    }
}
UniversityStudent st = new UniversityStudent("Surya", 21, 501);`,
        lineBlocks: [2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 0],
        steps: [
          { line: 16, nextLine: 10, block: 0, note: 'Instantiate new UniversityStudent("Surya", 21, 501)', vars: { call: 'new UniversityStudent()' }, ui: [{ label: 'new UniversityStudent()', sub: 'Constructor entry', value: 'Surya, 21, 501', block: 0 }], console: [] },
          { line: 11, nextLine: 3, block: 1, note: 'super(name, age) MUST execute first before child body', vars: { superCall: 'Person("Surya", 21)' }, ui: [{ label: 'super(name, age)', sub: 'Transfers control to Parent', value: 'Line 11 -> Line 3', block: 1 }], console: [] },
          { line: 5, nextLine: 12, block: 2, note: 'Parent Person constructor completes first!', vars: { name: 'Surya', age: 21 }, ui: [{ label: '1st: Parent Constructor', sub: 'Person initialized', value: 'Surya (21)', block: 2 }], console: ['[Parent] Person: Surya'] },
          { line: 13, nextLine: 16, block: 3, note: 'Control returns to Child constructor, sets rollNumber = 501', vars: { name: 'Surya', age: 21, rollNumber: 501 }, ui: [{ label: '1st: Parent Person', value: 'Surya (21)', block: 2 }, { label: '2nd: Child UniversityStudent', value: 'Roll #501', block: 3 }], console: ['[Parent] Person: Surya', '[Child] RollNo: 501'] }
        ]
      },
      {
        label: '2. Multilevel Inheritance (3 Tiers)',
        title: 'BankAccount -> Savings -> PremiumSavings',
        blockNames: { 0: '1. Level 1 Base (Red)', 1: '2. Level 2 Savings (Amber)', 2: '3. Level 3 Premium (Sky)', 3: '4. Combined Output (Emerald)' },
        code: `class BankAccount { String accNo; double bal; }
class SavingsAccount extends BankAccount { double rate; }
class PremiumSavingsAccount extends SavingsAccount {
    double cashBack;
    void displayPremiumAccount() {
        displaySavingsAccount();
        System.out.println("CashBack: " + cashBack + "%");
    }
}`,
        lineBlocks: [0, 1, 2, 2, 3, 3, 3, 3, 2],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Level 1 BankAccount holds accNo & balance', vars: { level: 1, balance: 50000 }, ui: [{ label: 'Level 1: BankAccount', value: 'Rs. 50,000', block: 0 }], console: ['Level 1 (BankAccount) -> Balance: 50000'] },
          { line: 2, nextLine: 3, block: 1, note: 'Level 2 SavingsAccount inherits BankAccount + adds 6.5% rate', vars: { level: 2, rate: '6.5%' }, ui: [{ label: 'Level 2: SavingsAccount', value: 'Rate 6.5%', block: 1 }], console: ['Level 1 (BankAccount) -> Balance: 50000', 'Level 2 (SavingsAccount) -> Rate: 6.5%'] },
          { line: 7, nextLine: 8, block: 3, note: 'Level 3 PremiumSavingsAccount adds 2.5% CashBack', vars: { level: 3, cashBack: '2.5%' }, ui: [{ label: 'Level 3: PremiumSavings', sub: 'Inherits all 3 levels', value: 'CashBack 2.5%', block: 3 }], console: ['Level 1 (BankAccount) -> Balance: 50000', 'Level 2 (SavingsAccount) -> Rate: 6.5%', 'Level 3 (Premium) -> CashBack: 2.5%'] }
        ]
      }
    ]
  },
  6: {
    title: 'Day 6: Array Operations Step-by-Step Scan',
    language: 'java',
    tasks: [
      {
        label: '1. Find Largest & Smallest',
        title: 'Linear Traversal on int[] arr',
        blockNames: { 0: '1. Init max/min (Red)', 1: '2. For Loop (Amber)', 2: '3. Compare >/< (Sky)', 3: '4. Final Result (Emerald)' },
        code: `int[] arr = { 12, -5, 44, -9, 28 };
int max = arr[0];
for (int i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}
System.out.println("Largest: " + max);`,
        lineBlocks: [0, 0, 1, 2, 2, 2, 1, 3],
        steps: [
          { line: 2, nextLine: 3, block: 0, note: 'Assume max = arr[0] = 12', vars: { i: 0, max: 12 }, ui: [{ label: 'arr[0] = 12', sub: 'Initial max', value: 'max = 12', block: 0 }], console: [] },
          { line: 4, nextLine: 3, block: 2, note: 'i=1: arr[1] (-5) > 12 is FALSE -> keep max=12', vars: { i: 1, 'arr[1]': -5, max: 12 }, ui: [{ label: 'Scan arr[1] = -5', sub: '-5 > 12 is false', value: 'max = 12', block: 1 }], console: [] },
          { line: 5, nextLine: 3, block: 2, note: 'i=2: arr[2] (44) > 12 is TRUE -> update max = 44!', vars: { i: 2, 'arr[2]': 44, max: 44 }, ui: [{ label: 'New Max Found!', sub: 'arr[2] = 44 > 12', value: 'max = 44', block: 2 }], console: [] },
          { line: 4, nextLine: 3, block: 1, note: 'i=3 (-9) & i=4 (28) both < 44 -> max stays 44', vars: { i: 4, 'arr[4]': 28, max: 44 }, ui: [{ label: 'Scanned Remaining', sub: '-9, 28 <= 44', value: 'max = 44', block: 1 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Loop ends, print Largest: 44', vars: { max: 44 }, ui: [{ label: 'Largest Number', value: '44', block: 3 }], console: ['Largest: 44'] }
        ]
      },
      {
        label: '2. Even/Odd & Sign Counters',
        title: 'countEvenOdd() & countPosNegZero()',
        blockNames: { 0: '1. Counters = 0 (Red)', 1: '2. For-Each (Amber)', 2: '3. Parity / Sign (Sky)', 3: '4. Tally Output (Emerald)' },
        code: `int even = 0, odd = 0, pos = 0, neg = 0, zero = 0;
for (int num : arr) {
    if (num % 2 == 0) even++; else odd++;
    if (num > 0) pos++; else if (num < 0) neg++; else zero++;
}
System.out.println("Even=" + even + ", Odd=" + odd);
System.out.println("Pos=" + pos + ", Neg=" + neg + ", Zero=" + zero);`,
        lineBlocks: [0, 1, 2, 2, 1, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Initialize counters for [12, -5, 0, 44, -9]', vars: { even: 0, odd: 0, pos: 0, neg: 0, zero: 0 }, ui: [{ label: 'Counters Reset', value: 'All = 0', block: 0 }], console: [] },
          { line: 3, nextLine: 4, block: 2, note: 'num=12: Even (+1) & Positive (+1)', vars: { num: 12, even: 1, pos: 1 }, ui: [{ label: 'num = 12', sub: '12 % 2 == 0 & > 0', value: 'even:1, pos:1', block: 2 }], console: [] },
          { line: 4, nextLine: 2, block: 2, note: 'After -5, 0, 44, -9: even=3, odd=2, pos=2, neg=2, zero=1', vars: { even: 3, odd: 2, pos: 2, neg: 2, zero: 1 }, ui: [{ label: 'Even / Odd', value: '3 / 2', block: 2 }, { label: 'Pos / Neg / Zero', value: '2 / 2 / 1', block: 2 }], console: [] },
          { line: 6, nextLine: 7, block: 3, note: 'Print final counts', vars: { even: 3, odd: 2, pos: 2, neg: 2, zero: 1 }, ui: [{ label: 'Final Array Stats', value: 'Even:3 Odd:2 Zero:1', block: 3 }], console: ['Even=3, Odd=2', 'Pos=2, Neg=2, Zero=1'] }
        ]
      }
    ]
  },
  7: {
    title: 'Day 7: Control Statements Live Flow (continue & break)',
    language: 'java',
    tasks: [
      {
        label: '1. for + continue (Skip Multiples of 3)',
        title: 'skipMultiplesOfThree() Jump Trace',
        blockNames: { 0: '1. Loop Setup (Red)', 1: '2. i % 3 == 0 (Amber)', 2: '3. continue Jump (Sky)', 3: '4. Print i (Emerald)' },
        code: `for (int i = 1; i <= 9; i++) {
    if (i % 3 == 0) {
        continue; // Skip printing & jump to i++
    }
    System.out.print(i + " ");
}`,
        lineBlocks: [0, 1, 2, 1, 3, 0],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Start for loop i = 1', vars: { i: 1 }, ui: [{ label: 'Loop i = 1', value: 'Start', block: 0 }], console: [] },
          { line: 5, nextLine: 1, block: 3, note: 'i=1: 1 % 3 != 0 -> print 1', vars: { i: 1 }, ui: [{ label: 'i = 1', value: 'Printed', block: 3 }], console: ['Output: 1 '] },
          { line: 5, nextLine: 1, block: 3, note: 'i=2: 2 % 3 != 0 -> print 2', vars: { i: 2 }, ui: [{ label: 'i = 1, 2', value: 'Printed', block: 3 }], console: ['Output: 1 2 '] },
          { line: 2, nextLine: 3, block: 1, note: 'i=3: 3 % 3 == 0 is TRUE!', vars: { i: 3, '3%3==0': true }, ui: [{ label: 'i = 3', sub: 'Divisible by 3!', value: 'TRUE', block: 1 }], console: ['Output: 1 2 '] },
          { line: 3, nextLine: 1, block: 2, note: 'continue skips Line 5 and jumps directly to i++ (i=4)!', vars: { i: 3, action: 'continue -> i++' }, ui: [{ label: 'i = 3 SKIPPED', sub: 'continue bypassed print', value: 'JUMP', block: 2 }], console: ['Output: 1 2 '] },
          { line: 5, nextLine: 1, block: 3, note: 'i=4, 5 printed; i=6 skipped; i=7, 8 printed; i=9 skipped', vars: { i: 9, printed: '1 2 4 5 7 8' }, ui: [{ label: 'Printed', value: '1 2 4 5 7 8', block: 3 }, { label: 'Skipped (continue)', value: '3, 6, 9', block: 2 }], console: ['Output: 1 2 4 5 7 8 '] }
        ]
      },
      {
        label: '2. while + break (Login Auth)',
        title: 'loginAttemptSystem() Termination Trace',
        blockNames: { 0: '1. Auth Config (Red)', 1: '2. while(attempts<3) (Amber)', 2: '3. Match Check (Sky)', 3: '4. Success Output (Emerald)', 4: '5. break Loop (Violet)' },
        code: `final String correct = "jeyam55";
int attempts = 0;
while (attempts < 3) {
    attempts++;
    String pwd = sc.nextLine();
    if (pwd.equals(correct)) {
        System.out.println("Login Successful");
        break;
    } else {
        System.out.println("Invalid Password.");
    }
}`,
        lineBlocks: [0, 0, 1, 2, 2, 1, 3, 4, 1, 3, 1, 0],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Set master password = "jeyam55", attempts = 0', vars: { correct: 'jeyam55', attempts: 0 }, ui: [{ label: 'Auth Guard Ready', value: '0 / 3 attempts', block: 0 }], console: [] },
          { line: 4, nextLine: 6, block: 2, note: 'Attempt 1: user enters "wrong"', vars: { attempts: 1, pwd: 'wrong' }, ui: [{ label: 'Attempt 1', sub: 'Input: "wrong"', value: 'Checking...', block: 2 }], console: [] },
          { line: 10, nextLine: 3, block: 3, note: '"wrong" != "jeyam55" -> Invalid Password, loop continues', vars: { attempts: 1, match: false }, ui: [{ label: 'Attempt 1 Failed', value: 'Invalid Password', block: 1 }], console: ['Invalid Password.'] },
          { line: 4, nextLine: 6, block: 2, note: 'Attempt 2: user enters "jeyam55"', vars: { attempts: 2, pwd: 'jeyam55' }, ui: [{ label: 'Attempt 2', sub: 'Input: "jeyam55"', value: 'MATCH!', block: 2 }], console: ['Invalid Password.'] },
          { line: 7, nextLine: 8, block: 3, note: 'Print "Login Successful"', vars: { attempts: 2, match: true }, ui: [{ label: 'Login Successful', value: 'Authenticated', block: 3 }], console: ['Invalid Password.', 'Login Successful'] },
          { line: 8, nextLine: 12, block: 4, note: 'break immediately terminates while loop (skips Attempt 3)!', vars: { attempts: 2, loop: 'broken' }, ui: [{ label: 'Loop Terminated', sub: 'Attempt 3 not needed', value: 'break;', block: 4 }], console: ['Invalid Password.', 'Login Successful'] }
        ]
      }
    ]
  },
  9: {
    title: 'Day 9: String Assignment Live Execution (Q1 - Q5)',
    language: 'java',
    tasks: [
      {
        label: '1. First Non-Repeated Char',
        title: 'firstNonRepeatedChar("swiss") -> w',
        blockNames: { 0: '1. Freq Table (Red)', 1: '2. Count Pass (Amber)', 2: '3. Scan freq==1 (Sky)', 3: '4. Output (Emerald)' },
        code: `int[] freq = new int[256];
for (int i = 0; i < str.length(); i++) {
    freq[str.charAt(i)]++;
}
char result = '\\0';
for (int i = 0; i < str.length(); i++) {
    if (freq[str.charAt(i)] == 1) {
        result = str.charAt(i);
        break;
    }
}
System.out.println("Output: " + result);`,
        lineBlocks: [0, 1, 1, 1, 0, 2, 2, 3, 3, 2, 2, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Initialize freq[256] for "swiss"', vars: { str: '"swiss"' }, ui: [{ label: 'Input String', value: '"swiss"', block: 0 }], console: [] },
          { line: 3, nextLine: 6, block: 1, note: 'Frequencies: s=3, w=1, i=1', vars: { s: 3, w: 1, i: 1 }, ui: [{ label: 'Counts', value: 's:3, w:1, i:1', block: 1 }], console: [] },
          { line: 8, nextLine: 12, block: 3, note: 'i=0 (\'s\') has 3; i=1 (\'w\') has freq == 1 -> break!', vars: { i: 1, result: "'w'" }, ui: [{ label: 'First Unique', value: "'w'", block: 3 }], console: [] },
          { line: 12, nextLine: 12, block: 3, note: 'Print w', vars: { result: "'w'" }, ui: [{ label: 'Expected Output', value: 'w', block: 3 }], console: ['Output: w'] }
        ]
      },
      {
        label: '2. Remove Duplicates',
        title: 'removeDuplicates("programming") -> progamin',
        blockNames: { 0: '1. Setup (Red)', 1: '2. Loop Chars (Amber)', 2: '3. !seen[ch] (Sky)', 3: '4. Output (Emerald)' },
        code: `boolean[] seen = new boolean[256];
StringBuilder result = new StringBuilder();
for (int i = 0; i < str.length(); i++) {
    char ch = str.charAt(i);
    if (!seen[ch]) {
        seen[ch] = true;
        result.append(ch);
    }
}
System.out.println("Output: " + result.toString());`,
        lineBlocks: [0, 0, 1, 1, 2, 2, 3, 2, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Init seen[256] & StringBuilder for "programming"', vars: { str: '"programming"', result: '""' }, ui: [{ label: 'Input', value: '"programming"', block: 0 }], console: [] },
          { line: 7, nextLine: 3, block: 2, note: 'Keep p,r,o,g; skip duplicate r; keep a,m; skip m,g; keep i,n', vars: { result: '"progamin"' }, ui: [{ label: 'Deduplicated', value: '"progamin"', block: 2 }], console: [] },
          { line: 10, nextLine: 10, block: 3, note: 'Print progamin', vars: { result: '"progamin"' }, ui: [{ label: 'Expected Output', value: 'progamin', block: 3 }], console: ['Output: progamin'] }
        ]
      },
      {
        label: '3. Check Anagram',
        title: 'checkAnagram("listen", "silent") -> Anagram',
        blockNames: { 0: '1. Length Check (Red)', 1: '2. Balance Counts (Amber)', 2: '3. Verify Zero (Sky)', 3: '4. Output (Emerald)' },
        code: `int[] counts = new int[256];
for (int i = 0; i < a.length(); i++) {
    counts[a.charAt(i)]++;
    counts[b.charAt(i)]--;
}
boolean isAnagram = true;
for (int c : counts) {
    if (c != 0) { isAnagram = false; break; }
}
System.out.println(isAnagram ? "Anagram" : "Not Anagram");`,
        lineBlocks: [0, 1, 1, 1, 1, 0, 2, 2, 2, 3],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'a="listen" (6) and b="silent" (6) have equal length', vars: { a: '"listen"', b: '"silent"' }, ui: [{ label: 'Length Match', value: '6 == 6', block: 0 }], console: [] },
          { line: 4, nextLine: 7, block: 1, note: 'Increment for "listen" and decrement for "silent" -> net 0', vars: { netCounts: 'all 0' }, ui: [{ label: 'Balanced Counts', value: '0 across all chars', block: 1 }], console: [] },
          { line: 10, nextLine: 10, block: 3, note: 'All counts == 0 -> Anagram', vars: { isAnagram: true }, ui: [{ label: 'Expected Output', value: 'Anagram', block: 3 }], console: ['Anagram'] }
        ]
      },
      {
        label: '4. Reverse Each Word',
        title: 'reverseEachWord("Java is easy") -> avaJ si ysae',
        blockNames: { 0: '1. Split Words (Red)', 1: '2. Outer Word Loop (Amber)', 2: '3. Reverse Chars (Sky)', 3: '4. Output (Emerald)' },
        code: `String[] words = sentence.split(" ");
StringBuilder out = new StringBuilder();
for (String w : words) {
    StringBuilder rev = new StringBuilder();
    for (int j = w.length() - 1; j >= 0; j--) rev.append(w.charAt(j));
    out.append(rev).append(" ");
}
System.out.println(out.toString().trim());`,
        lineBlocks: [0, 0, 1, 2, 2, 3, 1, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Split into ["Java", "is", "easy"]', vars: { words: 3 }, ui: [{ label: 'Words', value: 'Java | is | easy', block: 0 }], console: [] },
          { line: 6, nextLine: 3, block: 2, note: 'Reverse each word in place: avaJ, si, ysae', vars: { out: '"avaJ si ysae"' }, ui: [{ label: 'Reversed Words', value: 'avaJ si ysae', block: 2 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Print avaJ si ysae', vars: { out: '"avaJ si ysae"' }, ui: [{ label: 'Expected Output', value: 'avaJ si ysae', block: 3 }], console: ['avaJ si ysae'] }
        ]
      },
      {
        label: '5. 2nd Most Repeated Char',
        title: 'secondMostRepeatedChar("aabbcccdddd") -> c (3)',
        blockNames: { 0: '1. Freq Table (Red)', 1: '2. Track Maxes (Amber)', 2: '3. Shift 1st -> 2nd (Sky)', 3: '4. Output (Emerald)' },
        code: `int[] freq = new int[256];
for (int i = 0; i < str.length(); i++) freq[str.charAt(i)]++;
int firstMax = 0, secondMax = 0;
char firstCh = '\\0', secondCh = '\\0';
for (int i = 0; i < str.length(); i++) {
    char ch = str.charAt(i); int f = freq[ch];
    if (ch == firstCh || ch == secondCh) continue;
    if (f > firstMax) { secondMax = firstMax; secondCh = firstCh; firstMax = f; firstCh = ch; }
    else if (f > secondMax && f < firstMax) { secondMax = f; secondCh = ch; }
}
System.out.println(secondCh + " (frequency: " + secondMax + ")");`,
        lineBlocks: [0, 0, 1, 1, 1, 1, 1, 2, 2, 1, 3],
        steps: [
          { line: 2, nextLine: 5, block: 0, note: 'Counts: a=2, b=2, c=3, d=4', vars: { a: 2, b: 2, c: 3, d: 4 }, ui: [{ label: 'Frequencies', value: 'a:2 b:2 c:3 d:4', block: 0 }], console: [] },
          { line: 8, nextLine: 11, block: 2, note: 'd (4) is 1st most, c (3) becomes 2nd most', vars: { firstCh: "'d'", firstMax: 4, secondCh: "'c'", secondMax: 3 }, ui: [{ label: '1st: d (4)', value: '2nd: c (3)', block: 2 }], console: [] },
          { line: 11, nextLine: 11, block: 3, note: 'Print c (frequency: 3)', vars: { secondCh: "'c'", secondMax: 3 }, ui: [{ label: 'Expected Output', value: 'c (frequency: 3)', block: 3 }], console: ['c (frequency: 3)'] }
        ]
      }
    ]
  },
  10: {
    title: 'Day 10: JDBC Assignment Live Execution (A-D Simulated DB)',
    language: 'java',
    tasks: [
      {
        label: 'A. Statement (Update & Query)',
        title: "Statement: Update Arun's mark to 95 & Query > 80",
        blockNames: { 0: '1. SQL Setup (Red)', 1: '2. Statement (Amber)', 2: '3. Execute SQL (Sky)', 3: '4. Output (Emerald)' },
        code: `Statement stmt = conn.createStatement();
int rows = stmt.executeUpdate("UPDATE student SET mark = 95 WHERE name = 'Arun'");
ResultSet rs = stmt.executeQuery("SELECT id, name, mark FROM student WHERE mark > 80");
while (rs.next()) {
    System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
}`,
        lineBlocks: [1, 2, 2, 3, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 1, note: 'Open JDBC Statement on simulated school_db', vars: { conn: 'OPEN', autoCommit: true }, ui: [{ label: 'DB Connection', value: 'school_db Ready', block: 0 }], console: [] },
          { line: 2, nextLine: 3, block: 2, note: "Update Arun's mark 78 -> 95 (1 row affected)", vars: { rowsAffected: 1, Arun: 95 }, ui: [{ label: 'UPDATE student', value: 'Arun mark = 95', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Query mark > 80 returns Arun (95) & Surya (94)', vars: { matched: 2 }, ui: [{ label: '1 | Arun', value: '95', block: 3 }, { label: '2 | Surya', value: '94', block: 3 }], console: ['1 | Arun | 95', '2 | Surya | 94'] }
        ]
      },
      {
        label: 'B. PreparedStatement (Scanner)',
        title: 'PreparedStatement Parameter Binding (?)',
        blockNames: { 0: '1. Scanner Input (Red)', 1: '2. prepareStatement (Amber)', 2: '3. Bind ? Params (Sky)', 3: '4. Output (Emerald)' },
        code: `String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
PreparedStatement pstmt = conn.prepareStatement(sql);
pstmt.setInt(1, 4); pstmt.setString(2, "Divya");
pstmt.setInt(3, 91); pstmt.setString(4, "Madurai");
int rows = pstmt.executeUpdate();
System.out.println("Inserted " + rows + " record.");`,
        lineBlocks: [0, 1, 2, 2, 2, 3],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'Precompile parameterized INSERT with 4 ? placeholders', vars: { sql: 'INSERT ... (?, ?, ?, ?)' }, ui: [{ label: 'PreparedStatement', value: 'Compiled', block: 1 }], console: [] },
          { line: 4, nextLine: 5, block: 2, note: 'Bind (4, "Divya", 91, "Madurai") safely', vars: { p1: 4, p2: 'Divya', p3: 91, p4: 'Madurai' }, ui: [{ label: 'Bound Row', value: '4 | Divya | 91 | Madurai', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Execute & commit new student record', vars: { rows: 1 }, ui: [{ label: 'Inserted', value: '1 record', block: 3 }], console: ['Inserted 1 record.'] }
        ]
      },
      {
        label: 'C. CallableStatement (IN & OUT)',
        title: 'Stored Procedure sp_get_student_mark(IN, OUT)',
        blockNames: { 0: '1. prepareCall (Red)', 1: '2. IN Param (Amber)', 2: '3. registerOutParameter (Sky)', 3: '4. Read OUT (Emerald)' },
        code: `CallableStatement cstmt = conn.prepareCall("{call sp_get_student_mark(?, ?)}");
cstmt.setInt(1, 1);
cstmt.registerOutParameter(2, Types.INTEGER);
cstmt.execute();
int mark = cstmt.getInt(2);
System.out.println("Returned Mark via OUT: " + mark);`,
        lineBlocks: [0, 1, 2, 2, 3, 3],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'Bind IN parameter p_id = 1', vars: { IN_p_id: 1 }, ui: [{ label: 'IN Param', value: 'p_id = 1', block: 1 }], console: [] },
          { line: 3, nextLine: 4, block: 2, note: 'Register parameter 2 as OUT Types.INTEGER', vars: { OUT_type: 'INTEGER' }, ui: [{ label: 'OUT Registered', value: 'Types.INTEGER', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Retrieve OUT parameter value 78', vars: { OUT_mark: 78 }, ui: [{ label: 'OUT p_mark', value: '78', block: 3 }], console: ['Returned Mark via OUT: 78'] }
        ]
      },
      {
        label: 'D. Transactions (Savepoint & Batch)',
        title: 'Savepoint Rollback & Batch Commit',
        blockNames: { 0: '1. autoCommit=false (Red)', 1: '2. Savepoint (Amber)', 2: '3. rollback(sp1) (Sky)', 3: '4. commit() (Emerald)' },
        code: `conn.setAutoCommit(false);
// Insert ID 9 (Priya)
Savepoint sp1 = conn.setSavepoint("AfterFirstInsert");
// Insert ID 10 (Rahul) & ID 11 (Sneha)
conn.rollback(sp1);
conn.commit();
System.out.println("ID 9 committed; ID 10 & 11 reverted.");`,
        lineBlocks: [0, 0, 1, 1, 2, 3, 3],
        steps: [
          { line: 1, nextLine: 3, block: 0, note: 'Start manual transaction (setAutoCommit false)', vars: { autoCommit: false }, ui: [{ label: 'Transaction Open', value: 'autoCommit=false', block: 0 }], console: [] },
          { line: 3, nextLine: 5, block: 1, note: 'ID 9 inserted; Savepoint sp1 set before ID 10 & 11', vars: { savepoint: 'AfterFirstInsert', pending: '9, 10, 11' }, ui: [{ label: 'Savepoint sp1', value: 'After ID 9', block: 1 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'rollback(sp1) discards ID 10 & 11; commit() keeps ID 9', vars: { committed: 'ID 9', reverted: 'ID 10, 11' }, ui: [{ label: 'Committed', value: 'ID 9 kept', block: 3 }], console: ['ID 9 committed; ID 10 & 11 reverted.'] }
        ]
      }
    ]
  },
  11: {
    title: 'Day 11: Collection Framework Assignment (5 Scenarios)',
    language: 'java',
    tasks: [
      {
        label: '1. ArrayList (Student Marks)',
        title: 'Duplicates Allowed + Index Access',
        blockNames: { 0: '1. Init ArrayList (Red)', 1: '2. Add 5 Marks (Amber)', 2: '3. get(2) (Sky)', 3: '4. Output (Emerald)' },
        code: `ArrayList<Integer> marks = new ArrayList<>();
marks.add(85); marks.add(92); marks.add(85);
marks.add(78); marks.add(95);
System.out.println("Mark at index 2: " + marks.get(2));`,
        lineBlocks: [0, 1, 1, 3],
        steps: [
          { line: 3, nextLine: 4, block: 1, note: 'Add 5 marks (duplicate 85 preserved at index 0 & 2)', vars: { size: 5 }, ui: [{ label: 'ArrayList<Integer>', value: '[85, 92, 85, 78, 95]', block: 1 }], console: [] },
          { line: 4, nextLine: 4, block: 3, note: 'O(1) index lookup marks.get(2) -> 85', vars: { 'get(2)': 85 }, ui: [{ label: 'marks.get(2)', value: '85', block: 3 }], console: ['Mark at index 2: 85'] }
        ]
      },
      {
        label: '2. LinkedList (Music Player)',
        title: 'addFirst, removeLast & ListIterator',
        blockNames: { 0: '1. Init LinkedList (Red)', 1: '2. Add 5 Songs (Amber)', 2: '3. Deque Ops (Sky)', 3: '4. Output (Emerald)' },
        code: `LinkedList<String> playlist = new LinkedList<>();
playlist.add("Song A"); playlist.add("Song B");
playlist.addFirst("Intro Track");
String removed = playlist.removeLast();
System.out.println("Removed: " + removed);`,
        lineBlocks: [0, 1, 2, 2, 3],
        steps: [
          { line: 4, nextLine: 5, block: 2, note: 'addFirst("Intro Track") & removeLast() -> "Song B"', vars: { head: 'Intro Track', removed: 'Song B' }, ui: [{ label: 'LinkedList', value: 'addFirst / removeLast', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Print removed track', vars: { removed: 'Song B' }, ui: [{ label: 'Output', value: 'Removed: Song B', block: 3 }], console: ['Removed: Song B'] }
        ]
      },
      {
        label: '3. Vector (Thread-Safe)',
        title: 'Synchronized Student Records',
        blockNames: { 0: '1. Init Vector (Red)', 1: '2. Add 5 Records (Amber)', 2: '3. Sync Lock (Sky)', 3: '4. Output (Emerald)' },
        code: `Vector<String> records = new Vector<>();
records.add("101: Arun"); records.add("102: Divya");
records.add("103: Karthik"); records.add("104: Surya"); records.add("105: Meena");
System.out.println("Thread-Safe (" + records.size() + "): " + records);`,
        lineBlocks: [0, 1, 1, 3],
        steps: [
          { line: 4, nextLine: 4, block: 3, note: 'Vector methods are synchronized across threads (5 records)', vars: { synchronized: true, size: 5 }, ui: [{ label: 'Vector<String>', value: '5 synchronized records', block: 3 }], console: ['Thread-Safe (5): [101: Arun, 102: Divya, 103: Karthik, 104: Surya, 105: Meena]'] }
        ]
      },
      {
        label: '4. HashSet (Unique Emails)',
        title: 'Reject Duplicate Emails',
        blockNames: { 0: '1. Init HashSet (Red)', 1: '2. Add 5 Emails (Amber)', 2: '3. Dup Check (Sky)', 3: '4. Output (Emerald)' },
        code: `HashSet<String> emails = new HashSet<>();
emails.add("arun@mail.com"); emails.add("surya@mail.com");
boolean dup = emails.add("surya@mail.com");
System.out.println("Duplicate added? " + dup);`,
        lineBlocks: [0, 1, 2, 3],
        steps: [
          { line: 3, nextLine: 4, block: 2, note: 'Duplicate "surya@mail.com" rejected -> returns false', vars: { dup: false }, ui: [{ label: 'HashSet.add(dup)', value: 'false (Rejected)', block: 2 }], console: [] },
          { line: 4, nextLine: 4, block: 3, note: 'Print duplicate rejection result', vars: { dup: false }, ui: [{ label: 'Unique Emails', value: 'No duplicates', block: 3 }], console: ['Duplicate added? false'] }
        ]
      },
      {
        label: '5. Stack (Text Editor Undo)',
        title: 'LIFO Latest Operation First',
        blockNames: { 0: '1. Init Stack (Red)', 1: '2. Push 5 Ops (Amber)', 2: '3. peek / pop (Sky)', 3: '4. Output (Emerald)' },
        code: `Stack<String> history = new Stack<>();
history.push("Type 'Hello'"); history.push("Bold Text");
history.push("Align Center");
System.out.println("Latest: " + history.pop());`,
        lineBlocks: [0, 1, 1, 3],
        steps: [
          { line: 4, nextLine: 4, block: 3, note: 'pop() returns latest pushed operation "Align Center"', vars: { latest: 'Align Center' }, ui: [{ label: 'Stack (LIFO)', value: 'pop -> Align Center', block: 3 }], console: ['Latest: Align Center'] }
        ]
      }
    ]
  },
  12: {
    title: 'Day 12: Map Assignment (HashMap, LinkedHashMap & TreeMap)',
    language: 'java',
    tasks: [
      {
        label: '1. HashMap (Employee Records)',
        title: 'Unique Keys & Value Replacement',
        blockNames: { 0: '1. Init HashMap (Red)', 1: '2. Put Records (Amber)', 2: '3. Duplicate Key (Sky)', 3: '4. Output (Emerald)' },
        code: `Map<Integer, String> employees = new HashMap<>();
employees.put(101, "Arun"); employees.put(102, "Divya");
String prev = employees.put(102, "Surya");
System.out.println("Replaced: " + prev + " | " + employees);`,
        lineBlocks: [0, 1, 2, 3],
        steps: [
          { line: 3, nextLine: 4, block: 2, note: 'Re-inserting key 102 replaces "Divya" with "Surya"', vars: { key: 102, prev: 'Divya', newVal: 'Surya' }, ui: [{ label: '102 -> Surya', sub: 'Replaced "Divya"', value: 'No duplicate keys', block: 2 }], console: [] },
          { line: 4, nextLine: 4, block: 3, note: 'Print replaced name and HashMap', vars: { size: 2 }, ui: [{ label: 'HashMap', value: '{101=Arun, 102=Surya}', block: 3 }], console: ['Replaced: Divya | {101=Arun, 102=Surya}'] }
        ]
      },
      {
        label: '2. LinkedHashMap (Orders)',
        title: 'Preserves Insertion Order',
        blockNames: { 0: '1. Init Map (Red)', 1: '2. Put Orders (Amber)', 2: '3. Update Key (Sky)', 3: '4. Output (Emerald)' },
        code: `Map<Integer, String> orders = new LinkedHashMap<>();
orders.put(5001, "Laptop"); orders.put(5002, "Headphones");
orders.put(5003, "Keyboard");
orders.put(5002, "Wireless Headphones");
System.out.println(orders);`,
        lineBlocks: [0, 1, 1, 2, 3],
        steps: [
          { line: 4, nextLine: 5, block: 2, note: 'Duplicate key 5002 updates value while keeping original slot', vars: { order: '5001 -> 5002 -> 5003' }, ui: [{ label: 'Order Preserved', value: '5001 -> 5002 -> 5003', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Print LinkedHashMap in exact placement order', vars: { insertionOrder: true }, ui: [{ label: 'LinkedHashMap', value: '3 Orders in Sequence', block: 3 }], console: ['{5001=Laptop, 5002=Wireless Headphones, 5003=Keyboard}'] }
        ]
      },
      {
        label: '3. TreeMap (Sorted Roll No)',
        title: 'Natural Ascending Key Sort',
        blockNames: { 0: '1. Init TreeMap (Red)', 1: '2. Put Unsorted (Amber)', 2: '3. Auto Sort (Sky)', 3: '4. Output (Emerald)' },
        code: `Map<Integer, String> students = new TreeMap<>();
students.put(105, "Meena"); students.put(101, "Arun");
students.put(103, "Surya"); students.put(102, "Divya");
System.out.println(students);`,
        lineBlocks: [0, 1, 2, 3],
        steps: [
          { line: 3, nextLine: 4, block: 2, note: 'Red-Black Tree sorts keys: 101, 102, 103, 105', vars: { sorted: '101..105' }, ui: [{ label: 'Ascending Keys', value: '101 < 102 < 103 < 105', block: 2 }], console: [] },
          { line: 4, nextLine: 4, block: 3, note: 'Print TreeMap in ascending roll number order', vars: { size: 4 }, ui: [{ label: 'TreeMap', value: '{101=Arun, 102=Divya, 103=Surya, 105=Meena}', block: 3 }], console: ['{101=Arun, 102=Divya, 103=Surya, 105=Meena}'] }
        ]
      }
    ]
  }
};
