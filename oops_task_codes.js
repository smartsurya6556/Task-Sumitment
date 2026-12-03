// Preloaded Java Source Code Dataset for OOPs-JAVA (Days 1 - 5)
window.OOPS_TASK_CODES = {
  1: `// OOPs Day 1 - Classes, Objects, State, Behavior & Constructors
class Student {
    String name;
    int rollNo;

    Student(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }

    void display() {
        System.out.println("Student: " + rollNo + " - " + name);
    }
}

class Product {
    String title;
    double price;

    Product() {
        this.title = "Sample Item";
        this.price = 0.0;
    }

    Product(String title, double price) {
        this.title = title;
        this.price = price;
    }

    void printBill(int qty) {
        System.out.println(title + " x" + qty + " = Rs." + (price * qty));
    }
}

public class ClassesAndConstructors {
    public static void main(String[] args) {
        Student s1 = new Student("Surya", 101);
        Student s2 = new Student("Divya", 102);
        s1.display();
        s2.display();

        Product p1 = new Product();
        Product p2 = new Product("Mechanical Keyboard", 750);
        p1.printBill(1);
        p2.printBill(2);
    }
}`,
  2: `// OOPs Day 2 - Inheritance & Subclassing (Single, Multilevel, Hierarchical)
class Employee {
    String name;
    double baseSalary;

    Employee(String name, double baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
}

// 1. Single Inheritance
class Developer extends Employee {
    double bonus;

    Developer(String name, double baseSalary, double bonus) {
        super(name, baseSalary);
        this.bonus = bonus;
    }

    void showPay() {
        System.out.println("Developer " + name + " Total Pay: Rs." + (baseSalary + bonus));
    }
}

// 2. Multilevel Inheritance
class TechLead extends Developer {
    int teamSize;

    TechLead(String name, double baseSalary, double bonus, int teamSize) {
        super(name, baseSalary, bonus);
        this.teamSize = teamSize;
    }

    void showLead() {
        System.out.println("TechLead " + name + " manages " + teamSize + " engineers.");
    }
}

// 3. Hierarchical Inheritance
class Tester extends Employee {
    Tester(String name, double baseSalary) { super(name, baseSalary); }
    void showRole() { System.out.println("QA Tester: " + name + " | Base: Rs." + baseSalary); }
}

public class InheritanceTypes {
    public static void main(String[] args) {
        Developer dev = new Developer("Surya", 40000, 8000);
        dev.showPay();

        TechLead lead = new TechLead("Arun", 65000, 12000, 6);
        lead.showPay();
        lead.showLead();

        Tester qa = new Tester("Meena", 35000);
        qa.showRole();
    }
}`,
  3: `// OOPs Day 3 - Polymorphism (Method Overloading vs Method Overriding)
class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
    double add(double a, double b) { return a + b; }
}

class Payment {
    void pay(double amount) {
        System.out.println("Generic Cash Payment: Rs." + amount);
    }
}

class UPIPayment extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("UPI Paid: Rs." + amount);
    }
}

class CardPayment extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Card Paid: Rs." + amount);
    }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        // 1. Compile-Time Polymorphism (Method Overloading)
        Calculator calc = new Calculator();
        System.out.println("add(10, 20) = " + calc.add(10, 20));
        System.out.println("add(10, 20, 30) = " + calc.add(10, 20, 30));
        System.out.println("add(2.5, 3.5) = " + calc.add(2.5, 3.5));

        // 2. Runtime Polymorphism (Method Overriding)
        Payment p1 = new UPIPayment();
        Payment p2 = new CardPayment();
        p1.pay(500);
        p2.pay(1250);
    }
}`,
  4: `// OOPs Day 4 - Encapsulation, Data Hiding, Getters & Setters
class Wallet {
    private String owner;
    private double balance;

    Wallet(String owner, double initialBalance) {
        this.owner = owner;
        this.balance = initialBalance >= 0 ? initialBalance : 0;
    }

    public String getOwner() { return owner; }
    public double getBalance() { return balance; }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited Rs." + amount + " | Balance: Rs." + balance);
        } else {
            System.out.println("Rejected invalid deposit: " + amount);
        }
    }

    public void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            System.out.println("Withdrawn Rs." + amount + " | Balance: Rs." + balance);
        } else {
            System.out.println("Insufficient or invalid withdrawal: " + amount);
        }
    }
}

public class EncapsulationDemo {
    public static void main(String[] args) {
        Wallet w = new Wallet("Surya", 1000);
        w.deposit(-200);
        w.deposit(500);
        w.withdraw(300);
        System.out.println(w.getOwner() + " Safe Balance: Rs." + w.getBalance());
    }
}`,
  5: `// OOPs Day 5 - Abstraction (Abstract Classes & Pure Interfaces)
abstract class Vehicle {
    abstract void start();

    void fuelCheck() {
        System.out.println("System check: Fuel / Battery OK.");
    }
}

class ElectricCar extends Vehicle {
    @Override
    void start() {
        System.out.println("ElectricCar: Silent push-button start!");
    }
}

interface Notification {
    void send(String message);
}

class EmailAlert implements Notification {
    @Override
    public void send(String message) {
        System.out.println("Email Sent: " + message);
    }
}

class SMSAlert implements Notification {
    @Override
    public void send(String message) {
        System.out.println("SMS Sent: " + message);
    }
}

public class AbstractionDemo {
    public static void main(String[] args) {
        Vehicle v = new ElectricCar();
        v.fuelCheck();
        v.start();

        Notification n1 = new EmailAlert();
        Notification n2 = new SMSAlert();
        n1.send("Order Confirmed");
        n2.send("OTP: 4829");
    }
}`
};
