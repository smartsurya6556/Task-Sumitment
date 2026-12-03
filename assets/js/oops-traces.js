// OOPs-JAVA Days 1 - 5 Live Code Reader & Execution Trace Presets
window.OOPS_LIVE_TRACES = {
  1: {
    title: 'OOPs Day 1: Classes, Objects & Constructors Live Trace',
    language: 'java',
    tasks: [
      {
        label: '1. Class, Object & Constructor',
        title: 'Student(name, rollNo) State & Behavior',
        blockNames: { 0: '1. Class Blueprint (Red)', 1: '2. Constructor (Amber)', 2: '3. Method Behavior (Sky)', 3: '4. Output (Emerald)' },
        code: `class Student {
    String name;
    int rollNo;
    Student(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    void display() {
        System.out.println(rollNo + " - " + name);
    }
}
Student s1 = new Student("Surya", 101);
s1.display();`,
        lineBlocks: [0, 0, 0, 1, 1, 1, 1, 2, 3, 2, 0, 1, 3],
        steps: [
          { line: 12, nextLine: 4, block: 1, note: 'new Student("Surya", 101) allocates object s1 and invokes constructor', vars: { obj: 's1', name: 'Surya', rollNo: 101 }, ui: [{ label: 'Object s1 Created', sub: 'Heap allocation + constructor', value: '101 - Surya', block: 1 }], console: [] },
          { line: 9, nextLine: 13, block: 3, note: 's1.display() prints object state', vars: { 's1.name': 'Surya', 's1.rollNo': 101 }, ui: [{ label: 's1.display()', value: '101 - Surya', block: 3 }], console: ['101 - Surya'] }
        ]
      },
      {
        label: '2. Constructor Overloading (Product)',
        title: 'Default vs Parameterized Constructor',
        blockNames: { 0: '1. Fields (Red)', 1: '2. Default Ctor (Amber)', 2: '3. Param Ctor (Sky)', 3: '4. Output (Emerald)' },
        code: `class Product {
    String title;
    double price;
    Product() { this.title = "Sample"; this.price = 0; }
    Product(String t, double p) { this.title = t; this.price = p; }
    void bill(int qty) { System.out.println(title + " Total: " + (price * qty)); }
}
Product p1 = new Product("Keyboard", 750);
p1.bill(2);`,
        lineBlocks: [0, 0, 0, 1, 2, 3, 0, 2, 3],
        steps: [
          { line: 8, nextLine: 5, block: 2, note: 'Matches 2-arg constructor Product("Keyboard", 750)', vars: { title: 'Keyboard', price: 750 }, ui: [{ label: 'Param Constructor', value: 'Keyboard (750)', block: 2 }], console: [] },
          { line: 9, nextLine: 9, block: 3, note: 'p1.bill(2) computes 750 * 2 = 1500.0', vars: { qty: 2, total: 1500.0 }, ui: [{ label: 'Bill Output', value: '1500.0', block: 3 }], console: ['Keyboard Total: 1500.0'] }
        ]
      }
    ]
  },
  2: {
    title: 'OOPs Day 2: Inheritance & Subclassing Live Trace',
    language: 'java',
    tasks: [
      {
        label: '1. Single Inheritance (Employee -> Developer)',
        title: 'Reusing Parent Fields via extends',
        blockNames: { 0: '1. Parent Class (Red)', 1: '2. Child extends (Amber)', 2: '3. Inherited Access (Sky)', 3: '4. Output (Emerald)' },
        code: `class Employee {
    String name = "Surya";
    double baseSalary = 40000;
}
class Developer extends Employee {
    double bonus = 8000;
    void totalPay() {
        System.out.println(name + " Pay: " + (baseSalary + bonus));
    }
}`,
        lineBlocks: [0, 0, 0, 0, 1, 1, 2, 3, 2, 1],
        steps: [
          { line: 5, nextLine: 8, block: 1, note: 'Developer inherits name & baseSalary from Employee', vars: { name: 'Surya', baseSalary: 40000, bonus: 8000 }, ui: [{ label: 'Developer Object', sub: 'Inherited + Own field', value: '40000 + 8000', block: 1 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'Compute total pay: 48000.0', vars: { totalPay: 48000.0 }, ui: [{ label: 'Total Pay', value: '48000.0', block: 3 }], console: ['Surya Pay: 48000.0'] }
        ]
      },
      {
        label: '2. Multilevel & Hierarchical',
        title: 'Account -> Savings & Current',
        blockNames: { 0: '1. Base Account (Red)', 1: '2. Subclass 1 (Amber)', 2: '3. Subclass 2 (Sky)', 3: '4. Output (Emerald)' },
        code: `class Account { String bank = "DevBank"; }
class Savings extends Account { double rate = 4.5; }
class Current extends Account { double limit = 50000; }
Savings s = new Savings();
System.out.println(s.bank + " Savings Rate: " + s.rate + "%");`,
        lineBlocks: [0, 1, 2, 1, 3],
        steps: [
          { line: 4, nextLine: 5, block: 1, note: 'Savings inherits bank="DevBank" from Account', vars: { bank: 'DevBank', rate: 4.5 }, ui: [{ label: 'Hierarchical Child', value: 'Savings extends Account', block: 1 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Print DevBank Savings Rate: 4.5%', vars: { rate: '4.5%' }, ui: [{ label: 'Output', value: 'DevBank Savings Rate: 4.5%', block: 3 }], console: ['DevBank Savings Rate: 4.5%'] }
        ]
      }
    ]
  },
  3: {
    title: 'OOPs Day 3: Polymorphism (Overloading vs Overriding)',
    language: 'java',
    tasks: [
      {
        label: '1. Method Overloading (Compile-Time)',
        title: 'Same Method Name, Different Parameters',
        blockNames: { 0: '1. Class Calc (Red)', 1: '2. add(int,int) (Amber)', 2: '3. add(double,double) (Sky)', 3: '4. Output (Emerald)' },
        code: `class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}
Calculator c = new Calculator();
System.out.println("Int: " + c.add(10, 20));
System.out.println("Double: " + c.add(2.5, 3.5));`,
        lineBlocks: [0, 1, 2, 0, 0, 3, 3],
        steps: [
          { line: 6, nextLine: 7, block: 1, note: 'Compiler binds c.add(10, 20) to int overload -> 30', vars: { overload: 'add(int,int)', result: 30 }, ui: [{ label: 'add(10, 20)', value: '30', block: 1 }], console: ['Int: 30'] },
          { line: 7, nextLine: 7, block: 3, note: 'Compiler binds c.add(2.5, 3.5) to double overload -> 6.0', vars: { overload: 'add(double,double)', result: 6.0 }, ui: [{ label: 'add(2.5, 3.5)', value: '6.0', block: 3 }], console: ['Int: 30', 'Double: 6.0'] }
        ]
      },
      {
        label: '2. Method Overriding (Runtime)',
        title: 'Parent Reference -> Child @Override',
        blockNames: { 0: '1. Parent Method (Red)', 1: '2. @Override Child (Amber)', 2: '3. Dynamic Dispatch (Sky)', 3: '4. Output (Emerald)' },
        code: `class Payment {
    void pay(int amt) { System.out.println("Cash: " + amt); }
}
class UPIPayment extends Payment {
    @Override void pay(int amt) { System.out.println("UPI Paid: Rs." + amt); }
}
Payment p = new UPIPayment(); // Runtime polymorphism
p.pay(500);`,
        lineBlocks: [0, 0, 0, 1, 1, 1, 2, 3],
        steps: [
          { line: 7, nextLine: 8, block: 2, note: 'Payment reference holds UPIPayment object at runtime', vars: { refType: 'Payment', actualObj: 'UPIPayment' }, ui: [{ label: 'Upcasting', value: 'Payment p = new UPIPayment()', block: 2 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'JVM dispatches to UPIPayment.pay(500)', vars: { amt: 500 }, ui: [{ label: 'Dynamic Dispatch', value: 'UPI Paid: Rs.500', block: 3 }], console: ['UPI Paid: Rs.500'] }
        ]
      }
    ]
  },
  4: {
    title: 'OOPs Day 4: Encapsulation, Data Hiding & Getters/Setters',
    language: 'java',
    tasks: [
      {
        label: '1. Private Balance + Validation',
        title: 'Wallet Encapsulation Guard',
        blockNames: { 0: '1. private Field (Red)', 1: '2. Setter Guard (Amber)', 2: '3. Getter Access (Sky)', 3: '4. Output (Emerald)' },
        code: `class Wallet {
    private double balance = 1000;
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
    public double getBalance() { return balance; }
}
Wallet w = new Wallet();
w.deposit(-200); // Rejected!
w.deposit(500);
System.out.println("Safe Balance: " + w.getBalance());`,
        lineBlocks: [0, 0, 1, 1, 1, 2, 0, 0, 1, 1, 3],
        steps: [
          { line: 9, nextLine: 10, block: 1, note: 'deposit(-200) fails amt > 0 guard -> balance stays 1000', vars: { amt: -200, balance: 1000 }, ui: [{ label: 'deposit(-200)', value: 'Rejected (balance=1000)', block: 1 }], console: [] },
          { line: 10, nextLine: 11, block: 1, note: 'deposit(500) passes guard -> balance becomes 1500', vars: { amt: 500, balance: 1500 }, ui: [{ label: 'deposit(500)', value: 'Accepted (balance=1500)', block: 2 }], console: [] },
          { line: 11, nextLine: 11, block: 3, note: 'getBalance() safely exposes 1500.0', vars: { balance: 1500.0 }, ui: [{ label: 'Safe Balance', value: '1500.0', block: 3 }], console: ['Safe Balance: 1500.0'] }
        ]
      }
    ]
  },
  5: {
    title: 'OOPs Day 5: Abstraction (Abstract Class & Interface)',
    language: 'java',
    tasks: [
      {
        label: '1. Abstract Class (Vehicle)',
        title: 'Abstract Method + Concrete Method',
        blockNames: { 0: '1. abstract class (Red)', 1: '2. Subclass impl (Amber)', 2: '3. Invoke via Ref (Sky)', 3: '4. Output (Emerald)' },
        code: `abstract class Vehicle {
    abstract void start();
    void fuel() { System.out.println("Fuel checked."); }
}
class ElectricCar extends Vehicle {
    void start() { System.out.println("Battery Silent Start!"); }
}
Vehicle v = new ElectricCar();
v.fuel();
v.start();`,
        lineBlocks: [0, 0, 0, 0, 1, 1, 1, 2, 3, 3],
        steps: [
          { line: 8, nextLine: 9, block: 2, note: 'Vehicle reference points to ElectricCar', vars: { obj: 'ElectricCar' }, ui: [{ label: 'Abstract Ref', value: 'Vehicle v = new ElectricCar()', block: 2 }], console: [] },
          { line: 10, nextLine: 10, block: 3, note: 'Run inherited concrete fuel() and implemented start()', vars: { started: true }, ui: [{ label: 'Abstraction', value: 'Battery Silent Start!', block: 3 }], console: ['Fuel checked.', 'Battery Silent Start!'] }
        ]
      },
      {
        label: '2. Pure Interface (Notification)',
        title: '100% Contract via implements',
        blockNames: { 0: '1. interface (Red)', 1: '2. implements (Amber)', 2: '3. Polymorphic Call (Sky)', 3: '4. Output (Emerald)' },
        code: `interface Notification {
    void send(String msg);
}
class EmailAlert implements Notification {
    public void send(String msg) {
        System.out.println("Email Sent: " + msg);
    }
}
Notification n = new EmailAlert();
n.send("Order Confirmed");`,
        lineBlocks: [0, 0, 0, 1, 1, 3, 1, 1, 2, 3],
        steps: [
          { line: 10, nextLine: 10, block: 3, note: 'Invoke send() through Notification interface contract', vars: { channel: 'EmailAlert', msg: 'Order Confirmed' }, ui: [{ label: 'EmailAlert', value: 'Email Sent: Order Confirmed', block: 3 }], console: ['Email Sent: Order Confirmed'] }
        ]
      }
    ]
  }
};
