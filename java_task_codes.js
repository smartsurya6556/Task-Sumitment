// DevTask HUB — Core Java Task Code Repository
// Embedded dataset for 100% offline & local file:/// compatibility

window.JAVA_TASK_CODES = {
  1: `// Day 1 - Variable Types

// 1. Student Registration (Instance Variables)
class Student {
    String name;
    int rollNo;

    void register(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }

    void display() {
        System.out.println("Roll No: " + rollNo + ", Name: " + name);
    }
}

// 2. Employee Counter (Static Variable)
class Employee {
    static int count = 0;
    int id;
    String name;

    void register(int id, String name) {
        this.id = id;
        this.name = name;
        count++;
    }

    void display() {
        System.out.println("ID: " + id + ", Name: " + name);
    }
}

// 3. Electricity Bill (Local Variables)
class ElectricityBill {
    void calculateBill(int units) {
        double bill;

        if (units <= 100) {
            bill = units * 2;
        } else if (units <= 200) {
            bill = (100 * 2) + ((units - 100) * 3);
        } else {
            bill = (100 * 2) + (100 * 3) + ((units - 200) * 5);
        }

        System.out.println("Units: " + units + " | Bill: Rs. " + bill);
    }
}

public class VariableTypesAssignment {
    public static void main(String[] args) {
        // Task 1: Student Registration
        System.out.println("--- Student Registration ---");
        Student s1 = new Student();
        Student s2 = new Student();
        Student s3 = new Student();

        s1.register("Surya", 101);
        s2.register("Karthik", 102);
        s3.register("Praveen", 103);

        s1.display();
        s2.display();
        s3.display();

        // Task 2: Employee Counter
        System.out.println("\\n--- Employee Counter ---");
        Employee e1 = new Employee();
        Employee e2 = new Employee();
        Employee e3 = new Employee();

        e1.register(101, "Anand");
        e2.register(102, "Divya");
        e3.register(103, "Vimal");

        e1.display();
        e2.display();
        e3.display();
        System.out.println("Total Employees Created: " + Employee.count);

        // Task 3: Electricity Bill
        System.out.println("\\n--- Electricity Bill Calculation ---");
        ElectricityBill eb = new ElectricityBill();
        eb.calculateBill(80);
        eb.calculateBill(150);
        eb.calculateBill(250);
    }
}`,
  2: `// Day 2 - Banking Operations
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.*;

public class BankingOperations {
	
	private double balance = 0;
	private String Pin = "5542";
	
	public void setBalance(double amount) {
		balance = amount;
	}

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
				System.out.println("Please Enter The Sufficient Balance :");
				amount = sc.nextDouble();
			}
		}
	}

	public void checkBalance(Scanner sc, String enterpin) {
		while (true) {
			if (!enterpin.equals(Pin) || enterpin.length() != 4) {
				System.out.println("Invalid PIN ");
				System.out.println("Enter The Carect PIN");
				enterpin = sc.nextLine();
			} else {
				System.out.println("Current Balance :" + balance);
				break;
			}
		}
	}

	public void displayTransationSummary(double initialamount, double depositamount, double withrawamount) {
		System.out.println("           ----   Account TransationSummary  ----");
		System.out.println("                                                   ");
		System.out.println("     Initial Balance :" + " ₹ " + initialamount);
		System.out.println("     Deposited :" + " ₹ " + depositamount);
		System.out.println("     Withdrawn :" + " ₹ " + withrawamount);
		System.out.println("     Final Balance :" + " ₹ " + balance);
		System.out.println("                                                   ");
		System.out.println("- - - - - - - - - - - - - - - - - - - -");
	}

	public static void main(String[] args) {
		Scanner sc = new Scanner(System.in);
		BankingOperations ac = new BankingOperations();
		
		System.out.println("Enter The initail Amount :");
		double initialamount = sc.nextDouble();
		ac.setBalance(initialamount);
		
		System.out.println("Enter The deposit Amount :");
		double depositamount = sc.nextDouble();
		ac.deposit(depositamount);
		
		System.out.println("Enter The Withraw Amount :");
		double withrawamount = sc.nextDouble();
		
		System.out.println("Enter The PIN :");
		int pin = sc.nextInt();
		String enterpin = String.valueOf(pin);
		
		ac.withraw(sc, withrawamount);
		ac.checkBalance(sc, enterpin);
		ac.displayTransationSummary(initialamount, depositamount, withrawamount);
		
		sc.close();
	}
}`,
  3: `// Day 3 - Default Constructor & Student Registration
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Scanner;

// Requirement 1 & 2: Class Student with variables and no explicitly declared constructor
class Student {
    int studentId;
    String studentName;
    String course;

    // Default Constructor is automatically provided by the Java compiler.
    // Default values assigned by JVM:
    // int -> 0
    // String (Reference types) -> null

    // Requirement 3: Method to display student information
    void displayDetails() {
        System.out.println("Student ID   : " + studentId);
        System.out.println("Student Name : " + studentName);
        System.out.println("Course       : " + course);
    }
}

public class StudentRegistration {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Requirement 4 & Task: Create an object and call displayDetails() to observe default values
        System.out.println("=================================================");
        System.out.println("1. Observing Default Values (No Explicit Constructor)");
        System.out.println("=================================================");
        Student defaultStudent = new Student();
        defaultStudent.displayDetails();
        System.out.println("-------------------------------------------------");
        System.out.println("Task Answer: Uninitialized variables default to:");
        System.out.println("  • int studentId     = 0");
        System.out.println("  • String studentName = null");
        System.out.println("  • String course     = null");
        System.out.println("=================================================\\n");

        // Advanced Feature: Taking User Input using Scanner
        System.out.println("=================================================");
        System.out.println("2. Student Registration via Scanner Input");
        System.out.println("=================================================");
        Student registeredStudent = new Student();

        System.out.print("Enter Student ID: ");
        registeredStudent.studentId = sc.nextInt();
        sc.nextLine(); // Consume newline left-over

        System.out.print("Enter Student Name: ");
        registeredStudent.studentName = sc.nextLine();

        System.out.print("Enter Course: ");
        registeredStudent.course = sc.nextLine();

        System.out.println("\\n-------------------------------------------------");
        System.out.println("--- Registered Student Details ---");
        System.out.println("-------------------------------------------------");
        registeredStudent.displayDetails();
        System.out.println("=================================================");

        sc.close();
    }
}`,
  4: `// Day 4 - OOPs Concepts & Interactive Menu Loop
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Scanner;

// TASK 1: Constructor Overloading
class StudentRecord {
    String name;
    int age;

    StudentRecord(String name) {
        this.name = name;
        this.age = 0;
    }

    StudentRecord(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println("  Name: " + name + (age > 0 ? " | Age: " + age : " | Age: Not Provided"));
    }
}

// TASK 2: Method Overloading & Overriding
class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

class BaseEmployee {
    String name;
    double salary;
    BaseEmployee(String name, double salary) { this.name = name; this.salary = salary; }
    double calculateBonus() { return salary * 0.05; }
}

class DeveloperEmployee extends BaseEmployee {
    DeveloperEmployee(String name, double salary) { super(name, salary); }
    @Override double calculateBonus() { return salary * 0.12; }
}

class ManagerEmployee extends BaseEmployee {
    ManagerEmployee(String name, double salary) { super(name, salary); }
    @Override double calculateBonus() { return salary * 0.20; }
}

// TASK 3: Encapsulation
class BankAccount {
    private String accountHolder;
    private double balance;

    BankAccount(String accountHolder, double initialBalance) {
        this.accountHolder = accountHolder;
        this.balance = Math.max(0, initialBalance);
    }

    public String getAccountHolder() { return accountHolder; }
    public double getBalance() { return balance; }

    public boolean withdraw(double amount) {
        if (amount <= balance && amount > 0) {
            balance -= amount;
            System.out.println("  Successfully withdrawn: ₹" + amount + " | Remaining Balance: ₹" + balance);
            return true;
        } else {
            System.out.println("  Transaction Failed: Insufficient balance!");
            return false;
        }
    }
}

// TASK 4: Inheritance & Overriding
class StaffMember {
    int id;
    String name;
    StaffMember(int id, String name) { this.id = id; this.name = name; }
    void displayResponsibilities() { System.out.println("  Role: General Staff Duties"); }
}

class SoftwareDeveloper extends StaffMember {
    SoftwareDeveloper(int id, String name) { super(id, name); }
    @Override void displayResponsibilities() {
        System.out.println("  Developer: " + name + " | Writes scalable code, reviews PRs, and fixes bugs.");
    }
}

class TeamManager extends StaffMember {
    TeamManager(int id, String name) { super(id, name); }
    @Override void displayResponsibilities() {
        System.out.println("  Manager: " + name + " | Leads sprint planning and oversees deliverables.");
    }
}

// TASK 5: Abstraction & Runtime Polymorphism
abstract class Payment {
    double amount;
    Payment(double amount) { this.amount = amount; }
    abstract void processPayment();
}

class UPIPayment extends Payment {
    String upiId;
    UPIPayment(double amount, String upiId) { super(amount); this.upiId = upiId; }
    @Override void processPayment() {
        System.out.println("  [UPI Gateway] Payment of ₹" + amount + " via " + upiId + " approved instantly.");
    }
}

class CreditCardPayment extends Payment {
    String cardNumber;
    CreditCardPayment(double amount, String cardNumber) { super(amount); this.cardNumber = cardNumber; }
    @Override void processPayment() {
        System.out.println("  [Card Gateway] Payment of ₹" + amount + " authorized via 3D Secure OTP.");
    }
}

public class OOPsAssignment {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Day 4: Core OOPs & Loop-Based Interactive Console");
        // Interactive menu loop with while(true)
        sc.close();
    }
}`,
  5: `// Day 5 - Inheritance Types & super() Constructor Execution
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Scanner;

// SCENARIO 1: Basic Inheritance (Employee -> Developer, Tester)
// [IMPORTANT: INHERITANCE TYPE: SINGLE / BASIC INHERITANCE]
class Employee {
    String name;
    double salary;
    Employee(String name, double salary) { this.name = name; this.salary = salary; }
    void displayEmployee() { System.out.println("  Name: " + name + " | Salary: ₹" + salary); }
}

class Developer extends Employee {
    String programmingLanguage;
    Developer(String name, double salary, String programmingLanguage) {
        super(name, salary);
        this.programmingLanguage = programmingLanguage;
    }
    void displayDeveloper() {
        displayEmployee();
        System.out.println("  Role: Developer | Language: " + programmingLanguage);
    }
}

class Tester extends Employee {
    String testingTool;
    Tester(String name, double salary, String testingTool) {
        super(name, salary);
        this.testingTool = testingTool;
    }
    void displayTester() {
        displayEmployee();
        System.out.println("  Role: QA Tester | Testing Tool: " + testingTool);
    }
}

// SCENARIO 2: Method Reusability in Inheritance (Vehicle -> Car, Bike)
// [IMPORTANT: INHERITANCE TYPE: METHOD REUSABILITY IN INHERITANCE]
class Vehicle {
    String brand;
    Vehicle(String brand) { this.brand = brand; }
    void start() { System.out.println("  [" + brand + "] Ignition ON: Engine started successfully."); }
    void stop() { System.out.println("  [" + brand + "] Brakes engaged: Vehicle stopped safely."); }
}

class Car extends Vehicle {
    int numberOfDoors;
    Car(String brand, int numberOfDoors) { super(brand); this.numberOfDoors = numberOfDoors; }
    void displayType() { System.out.println("  Vehicle Type: Four-Wheeler Passenger Car (" + numberOfDoors + " Doors)"); }
}

class Bike extends Vehicle {
    boolean hasGear;
    Bike(String brand, boolean hasGear) { super(brand); this.hasGear = hasGear; }
    void displayType() { System.out.println("  Vehicle Type: Two-Wheeler Motorcycle (" + (hasGear ? "Geared" : "Automatic") + ")"); }
}

// SCENARIO 3: Multilevel Inheritance (BankAccount -> Savings -> PremiumSavings)
// [IMPORTANT: INHERITANCE TYPE: MULTILEVEL INHERITANCE]
class BankAccount {
    String accountNumber;
    double balance;
    BankAccount(String accountNumber, double balance) { this.accountNumber = accountNumber; this.balance = balance; }
    void displayBaseAccount() { System.out.println("  Level 1 (BankAccount) -> Account No: " + accountNumber + " | Balance: ₹" + balance); }
}

class SavingsAccount extends BankAccount {
    double interestRate;
    SavingsAccount(String accountNumber, double balance, double interestRate) { super(accountNumber, balance); this.interestRate = interestRate; }
    void displaySavingsAccount() { displayBaseAccount(); System.out.println("  Level 2 (SavingsAccount) -> Annual Interest Rate: " + interestRate + "%"); }
}

class PremiumSavingsAccount extends SavingsAccount {
    double cashBackReward;
    PremiumSavingsAccount(String accountNumber, double balance, double interestRate, double cashBackReward) {
        super(accountNumber, balance, interestRate);
        this.cashBackReward = cashBackReward;
    }
    void displayPremiumAccount() {
        displaySavingsAccount();
        System.out.println("  Level 3 (PremiumSavingsAccount) -> CashBack Tier: " + cashBackReward + "% with Personal Concierge");
    }
}

// SCENARIO 4: Hierarchical Inheritance (Product -> Electronics, Clothing, Books)
// [IMPORTANT: INHERITANCE TYPE: HIERARCHICAL INHERITANCE]
class Product {
    int productId;
    double price;
    Product(int productId, double price) { this.productId = productId; this.price = price; }
    void displayProductBase() { System.out.print("  Product ID: #" + productId + " | Price: ₹" + price); }
}

class Electronics extends Product {
    int warrantyMonths;
    Electronics(int productId, double price, int warrantyMonths) { super(productId, price); this.warrantyMonths = warrantyMonths; }
    void displayDetails() { displayProductBase(); System.out.println(" | Category: Electronics | Warranty: " + warrantyMonths + " Months"); }
}

class Clothing extends Product {
    String size;
    Clothing(int productId, double price, String size) { super(productId, price); this.size = size; }
    void displayDetails() { displayProductBase(); System.out.println(" | Category: Clothing Apparels | Size: " + size); }
}

class Books extends Product {
    String author;
    Books(int productId, double price, String author) { super(productId, price); this.author = author; }
    void displayDetails() { displayProductBase(); System.out.println(" | Category: Educational Books | Author: " + author); }
}

// SCENARIO 5: Constructor Execution with super() (Person -> Student)
// [IMPORTANT: INHERITANCE TYPE: CONSTRUCTOR CHAINING VIA SUPER()]
class Person {
    String name;
    int age;
    Person(String name, int age) {
        this.name = name;
        this.age = age;
        System.out.println("  [Parent Constructor] Person initialized: Name=" + name + ", Age=" + age);
    }
}

class UniversityStudent extends Person {
    int rollNumber;
    UniversityStudent(String name, int age, int rollNumber) {
        super(name, age);
        this.rollNumber = rollNumber;
        System.out.println("  [Subclass Constructor] UniversityStudent initialized: RollNo=" + rollNumber);
    }
    void displayStudentDetails() {
        System.out.println("  Roll Number : " + rollNumber + " | Name: " + name + " | Age: " + age + " years old");
    }
}

public class InheritanceAssignment {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Day 5: 5 Inheritance Types & super() Execution");
        // Interactive menu loop with while(true)
        sc.close();
    }
}`,
  6: `// Day 6 - Array Operations (Largest, Smallest, Even/Odd, Sign Counts & Average)
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Scanner;
import java.util.Arrays;

public class ArrayOperations {

    // 1. Find the largest number in an array
    public static int findLargest(int[] arr) {
        int max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) max = arr[i];
        }
        return max;
    }

    // 2. Find the smallest number in an array
    public static int findSmallest(int[] arr) {
        int min = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < min) min = arr[i];
        }
        return min;
    }

    // 3. Count how many even and odd numbers are present
    public static void countEvenOdd(int[] arr) {
        int evenCount = 0, oddCount = 0;
        for (int num : arr) {
            if (num % 2 == 0) evenCount++;
            else oddCount++;
        }
        System.out.println("  • Even Numbers Count : " + evenCount);
        System.out.println("  • Odd Numbers Count  : " + oddCount);
    }

    // 4. Count positive numbers, negative numbers and zeros
    public static void countPosNegZero(int[] arr) {
        int pos = 0, neg = 0, zero = 0;
        for (int num : arr) {
            if (num > 0) pos++;
            else if (num < 0) neg++;
            else zero++;
        }
        System.out.println("  • Positive Numbers Count : " + pos);
        System.out.println("  • Negative Numbers Count : " + neg);
        System.out.println("  • Zeroes Count           : " + zero);
    }

    // 5. Calculate the average of all elements in an array
    public static double calculateAverage(int[] arr) {
        long sum = 0;
        for (int num : arr) sum += num;
        return (double) sum / arr.length;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Day 6: 5 Core Array Operations in Java");
        // Interactive menu loop with while(true)
        sc.close();
    }
}`,
  7: `// Day 7 - Control Statements (for, while, continue & break)
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Scanner;

public class ControlStatements {

    // 1. Skip Multiples of 3 (for & continue)
    public static void skipMultiplesOfThree() {
        System.out.println("--- Task 1: Numbers 1 to 30 (Skipping Multiples of 3) ---");
        System.out.print("Output: ");

        for (int i = 1; i <= 30; i++) {
            if (i % 3 == 0) {
                continue; // Skip multiples of 3
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }

    // 2. Login Attempt System (while & break)
    public static void loginAttemptSystem(Scanner sc) {
        System.out.println("--- Task 2: Login Attempt System (Max 3 Attempts) ---");
        final String correctPassword = "jeyam55";
        int attempts = 0;
        final int maxAttempts = 3;
        boolean loggedIn = false;

        while (attempts < maxAttempts) {
            attempts++;
            System.out.print("Attempt (" + attempts + "/" + maxAttempts + ") Enter Password: ");
            String enteredPassword = sc.nextLine().trim();

            if (enteredPassword.equals(correctPassword)) {
                System.out.println("Login Successful");
                loggedIn = true;
                break; // Stop the loop on success
            } else {
                System.out.println("Invalid Password.");
            }
        }

        if (!loggedIn) {
            System.out.println("Maximum attempts reached. Account Locked!");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        skipMultiplesOfThree();
        loginAttemptSystem(sc);
        sc.close();
    }
}`,
  8: `// Day 8 - Jagged Arrays & 20 Essential Java Pattern Programs
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Arrays;
import java.util.Scanner;

public class JaggedArrayAndPatterns {

    // J1. Basic Jagged Array (Uneven Column Sizes per Row)
    public static void basicJaggedArrayDemo() {
        int[][] jagged = new int[3][];
        jagged[0] = new int[] { 10, 20 };
        jagged[1] = new int[] { 30, 40, 50, 60 };
        jagged[2] = new int[] { 70, 80, 90 };

        int totalElements = 0;
        for (int i = 0; i < jagged.length; i++) {
            int rowSum = 0;
            System.out.print("Row " + i + " (len=" + jagged[i].length + "): ");
            for (int j = 0; j < jagged[i].length; j++) {
                System.out.print(jagged[i][j] + " ");
                rowSum += jagged[i][j];
                totalElements++;
            }
            System.out.println("| Row Sum = " + rowSum);
        }
        System.out.println("Total Elements Stored: " + totalElements);
    }

    // J2. Dynamic Triangular Jagged Array
    public static void dynamicTriangleJaggedArray(int n) {
        int[][] triangle = new int[n][];
        int counter = 1;
        for (int i = 0; i < n; i++) {
            triangle[i] = new int[i + 1];
            for (int j = 0; j < triangle[i].length; j++) {
                triangle[i][j] = counter++;
            }
        }
        for (int i = 0; i < triangle.length; i++) {
            System.out.print("arr[" + i + "] -> ");
            for (int val : triangle[i]) {
                System.out.printf("%-3d ", val);
            }
            System.out.println();
        }
    }

    // J3. Student Batch Marks (Jagged Array Analytics)
    public static void studentBatchJaggedMarks() {
        int[][] batchMarks = {
            { 88, 92, 79 },
            { 95, 84, 91, 76, 89 },
            { 82, 94 }
        };
        for (int b = 0; b < batchMarks.length; b++) {
            int max = batchMarks[b][0];
            int sum = 0;
            for (int mark : batchMarks[b]) {
                if (mark > max) max = mark;
                sum += mark;
            }
            double avg = (double) sum / batchMarks[b].length;
            System.out.printf("Batch %d (%d students): %s | Top: %d | Avg: %.2f%n",
                    b + 1, batchMarks[b].length, Arrays.toString(batchMarks[b]), max, avg);
        }
    }

    // 1. Square Hollow Pattern
    public static void squareHollowPattern(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i == 0 || j == 0 || i == n - 1 || j == n - 1) System.out.print("* ");
                else System.out.print("  ");
            }
            System.out.println();
        }
    }

    // 2. Number Triangular
    public static void numberTriangular(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print(i + " ");
            System.out.println();
        }
    }

    // 3. Number Increasing Pyramid
    public static void numberIncreasingPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 4. Number Increasing Reverse Pyramid
    public static void numberIncreasingReversePyramid(int n) {
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 5. Number Changing Pyramid
    public static void numberChangingPyramid(int n) {
        int num = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print((num++) + " ");
            System.out.println();
        }
    }

    // 6. Zero-One Triangle
    public static void zeroOneTriangle(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(((i + j) % 2 == 0 ? "1 " : "0 "));
            System.out.println();
        }
    }

    // 7. Palindrome Triangular
    public static void palindromeTriangular(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= 2 * (n - i); s++) System.out.print(" ");
            for (int j = i; j >= 1; j--) System.out.print(j + " ");
            for (int j = 2; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 8. Rhombus Pattern
    public static void rhombusPattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = 1; j <= n; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 9. Diamond Pattern
    public static void diamondPattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 10. Butterfly Star Pattern
    public static void butterflyStarPattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            for (int s = 1; s <= 2 * (n - i); s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            for (int s = 1; s <= 2 * (n - i); s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 11. Square Fill Pattern
    public static void squareFillPattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 12. Right Half Pyramid
    public static void rightHalfPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 13. Reverse Right Half Pyramid
    public static void reverseRightHalfPyramid(int n) {
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 14. Left Half Pyramid
    public static void leftHalfPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 15. Reverse Left Half Pyramid
    public static void reverseLeftHalfPyramid(int n) {
        for (int i = n; i >= 1; i--) {
            for (int s = 1; s <= n - i; s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 16. K Pattern
    public static void kPattern(int n) {
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
        for (int i = 2; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 17. Triangle Star Pattern
    public static void triangleStarPattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 18. Reverse Number Triangle Pattern
    public static void reverseNumberTrianglePattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = i; j <= n; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 19. Mirror Image Triangle Pattern
    public static void mirrorImageTrianglePattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = i; j <= n; j++) System.out.print(j + " ");
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = i; j <= n; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 20. Hollow Triangle Pattern
    public static void hollowTrianglePattern(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int k = 1; k <= 2 * i - 1; k++) {
                if (k == 1 || k == 2 * i - 1 || (i == n && k % 2 == 1)) System.out.print("*");
                else System.out.print(" ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = 5;
        basicJaggedArrayDemo();
        dynamicTriangleJaggedArray(n);
        studentBatchJaggedMarks();
        squareHollowPattern(n);
        numberTriangular(n);
        numberIncreasingPyramid(n);
        numberIncreasingReversePyramid(n);
        numberChangingPyramid(n);
        zeroOneTriangle(n);
        palindromeTriangular(n);
        rhombusPattern(n);
        diamondPattern(n);
        butterflyStarPattern(n);
        squareFillPattern(n);
        rightHalfPyramid(n);
        reverseRightHalfPyramid(n);
        leftHalfPyramid(n);
        reverseLeftHalfPyramid(n);
        kPattern(n);
        triangleStarPattern(n);
        reverseNumberTrianglePattern(n);
        mirrorImageTrianglePattern(n);
        hollowTrianglePattern(n);
        sc.close();
    }
}`,
  9: `// Day 9 - String Assignment (5 Core String Problems)
public class StringAssignment {

    // Q1. First Non-Repeated Character (Input: "swiss" -> w)
    public static void firstNonRepeatedChar(String str) {
        int[] freq = new int[256];
        for (int i = 0; i < str.length(); i++) {
            freq[str.charAt(i)]++;
        }
        char result = '\\0';
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (freq[ch] == 1) {
                result = ch;
                break;
            }
        }
        System.out.println("Input: " + str);
        System.out.println("First Non-Repeated Character: " + result);
    }

    // Q2. Remove Duplicate Characters (Input: "programming" -> progamin)
    public static void removeDuplicates(String str) {
        boolean[] seen = new boolean[256];
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (!seen[ch]) {
                seen[ch] = true;
                result.append(ch);
            }
        }
        System.out.println("Input: " + str);
        System.out.println("After Removing Duplicates: " + result.toString());
    }

    // Q3. Check Anagram (Input: "listen", "silent" -> Anagram)
    public static void checkAnagram(String s1, String s2) {
        String a = s1.replaceAll("\\\\s+", "").toLowerCase();
        String b = s2.replaceAll("\\\\s+", "").toLowerCase();
        boolean isAnagram = a.length() == b.length();
        if (isAnagram) {
            int[] counts = new int[256];
            for (int i = 0; i < a.length(); i++) {
                counts[a.charAt(i)]++;
                counts[b.charAt(i)]--;
            }
            for (int c : counts) {
                if (c != 0) {
                    isAnagram = false;
                    break;
                }
            }
        }
        System.out.println("Input: " + s1 + ", " + s2);
        System.out.println("Output: " + (isAnagram ? "Anagram" : "Not Anagram"));
    }

    // Q4. Reverse Each Word (Input: "Java is easy" -> avaJ si ysae)
    public static void reverseEachWord(String sentence) {
        String[] words = sentence.split(" ");
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            StringBuilder rev = new StringBuilder();
            for (int j = word.length() - 1; j >= 0; j--) {
                rev.append(word.charAt(j));
            }
            output.append(rev);
            if (i < words.length - 1) output.append(" ");
        }
        System.out.println("Input: " + sentence);
        System.out.println("Output: " + output.toString());
    }

    // Q5. Find the Second Most Repeated Character (Input: "aabbcccdddd" -> c, frequency: 3)
    public static void secondMostRepeatedChar(String str) {
        int[] freq = new int[256];
        for (int i = 0; i < str.length(); i++) {
            freq[str.charAt(i)]++;
        }
        int firstMax = 0, secondMax = 0;
        char firstChar = '\\0', secondChar = '\\0';
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            int f = freq[ch];
            if (f == 0 || ch == firstChar || ch == secondChar) continue;
            if (f > firstMax) {
                secondMax = firstMax; secondChar = firstChar;
                firstMax = f; firstChar = ch;
            } else if (f > secondMax && f < firstMax) {
                secondMax = f; secondChar = ch;
            }
        }
        System.out.println("Input: " + str);
        System.out.println("Second Most Repeated Character: " + secondChar + " (frequency: " + secondMax + ")");
    }

    public static void main(String[] args) {
        firstNonRepeatedChar("swiss");
        removeDuplicates("programming");
        checkAnagram("listen", "silent");
        reverseEachWord("Java is easy");
        secondMostRepeatedChar("aabbcccdddd");
    }
}`,
  10: `// Day 10 - JDBC Assignment (Statement, PreparedStatement, CallableStatement & Transactions)
/*
CREATE TABLE student (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    mark INT,
    city VARCHAR(30)
);
*/
import java.sql.*;
import java.util.Scanner;

public class JDBCAssignment {

    private static final String URL = "jdbc:mysql://localhost:3306/school_db";
    private static final String USER = "root";
    private static final String PASSWORD = "password";

    // A. Statement (1-5)
    public static void statementInsert(Connection conn) throws SQLException {
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (4, 'Divya', 91, 'Madurai')";
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate(sql);
            System.out.println("Inserted " + rows + " record via Statement.");
        }
    }

    public static void statementDisplayAll(Connection conn) throws SQLException {
        String sql = "SELECT id, name, mark, city FROM student";
        try (Statement stmt = conn.createStatement(); ResultSet rs = stmt.executeQuery(sql)) {
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark") + " | " + rs.getString("city"));
            }
        }
    }

    public static void statementUpdateArunMark(Connection conn) throws SQLException {
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate("UPDATE student SET mark = 95 WHERE name = 'Arun'");
            System.out.println("Updated Arun's mark to 95. Rows affected: " + rows);
        }
    }

    public static void statementDeleteById3(Connection conn) throws SQLException {
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate("DELETE FROM student WHERE id = 3");
            System.out.println("Deleted student with ID 3. Rows affected: " + rows);
        }
    }

    public static void statementDisplayAbove80(Connection conn) throws SQLException {
        try (Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery("SELECT id, name, mark, city FROM student WHERE mark > 80")) {
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
            }
        }
    }

    // B. PreparedStatement (1-5)
    public static void preparedInsert(Connection conn, Scanner sc) throws SQLException {
        int id = sc.nextInt(); String name = sc.next(); int mark = sc.nextInt(); String city = sc.next();
        try (PreparedStatement pstmt = conn.prepareStatement("INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)")) {
            pstmt.setInt(1, id); pstmt.setString(2, name); pstmt.setInt(3, mark); pstmt.setString(4, city);
            System.out.println("PreparedStatement inserted " + pstmt.executeUpdate() + " record.");
        }
    }

    public static void preparedUpdateMark(Connection conn, Scanner sc) throws SQLException {
        int id = sc.nextInt(), newMark = sc.nextInt();
        try (PreparedStatement pstmt = conn.prepareStatement("UPDATE student SET mark = ? WHERE id = ?")) {
            pstmt.setInt(1, newMark); pstmt.setInt(2, id);
            System.out.println("Updated ID " + id + " mark to " + newMark + " (rows: " + pstmt.executeUpdate() + ")");
        }
    }

    public static void preparedDisplayById(Connection conn, Scanner sc) throws SQLException {
        int id = sc.nextInt();
        try (PreparedStatement pstmt = conn.prepareStatement("SELECT id, name, mark, city FROM student WHERE id = ?")) {
            pstmt.setInt(1, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark") + " | " + rs.getString("city"));
            }
        }
    }

    public static void preparedDisplayByCity(Connection conn, Scanner sc) throws SQLException {
        String city = sc.next();
        try (PreparedStatement pstmt = conn.prepareStatement("SELECT id, name, mark, city FROM student WHERE city = ?")) {
            pstmt.setString(1, city);
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
            }
        }
    }

    public static void preparedDeleteById(Connection conn, Scanner sc) throws SQLException {
        int id = sc.nextInt();
        try (PreparedStatement pstmt = conn.prepareStatement("DELETE FROM student WHERE id = ?")) {
            pstmt.setInt(1, id);
            System.out.println("Deleted student ID " + id + " (rows: " + pstmt.executeUpdate() + ")");
        }
    }

    // C. CallableStatement (1-5)
    public static void callableInsertStudent(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_insert_student(?, ?, ?, ?)}")) {
            cstmt.setInt(1, 5); cstmt.setString(2, "Karthik"); cstmt.setInt(3, 88); cstmt.setString(4, "Coimbatore");
            cstmt.execute();
        }
    }

    public static void callableUpdateMark(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_update_mark(?, ?)}")) {
            cstmt.setInt(1, 2); cstmt.setInt(2, 92);
            cstmt.executeUpdate();
        }
    }

    public static void callableDeleteStudent(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_delete_student(?)}")) {
            cstmt.setInt(1, 5);
            cstmt.executeUpdate();
        }
    }

    public static void callableDisplayWithIn(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_display_student(?)}")) {
            cstmt.setInt(1, 1);
            try (ResultSet rs = cstmt.executeQuery()) {
                if (rs.next()) System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
            }
        }
    }

    public static void callableGetMarkOut(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_get_student_mark(?, ?)}")) {
            cstmt.setInt(1, 1);
            cstmt.registerOutParameter(2, Types.INTEGER);
            cstmt.execute();
            System.out.println("Returned Mark via OUT parameter (ID 1): " + cstmt.getInt(2));
        }
    }

    // D. Simple Transaction Assignments (1-5)
    public static void transactionCommitTwoRecords(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        try (PreparedStatement pstmt = conn.prepareStatement("INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)")) {
            pstmt.setInt(1, 6); pstmt.setString(2, "Meena"); pstmt.setInt(3, 86); pstmt.setString(4, "Salem"); pstmt.executeUpdate();
            pstmt.setInt(1, 7); pstmt.setString(2, "Vikram"); pstmt.setInt(3, 79); pstmt.setString(4, "Trichy"); pstmt.executeUpdate();
            conn.commit();
        } finally { conn.setAutoCommit(true); }
    }

    public static void transactionInsertAndRollback(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        try (PreparedStatement pstmt = conn.prepareStatement("INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)")) {
            pstmt.setInt(1, 8); pstmt.setString(2, "TempUser"); pstmt.setInt(3, 50); pstmt.setString(4, "Erode"); pstmt.executeUpdate();
            conn.rollback();
        } finally { conn.setAutoCommit(true); }
    }

    public static void transactionSavepointRollback(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        try (PreparedStatement pstmt = conn.prepareStatement("INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)")) {
            pstmt.setInt(1, 9); pstmt.setString(2, "Priya"); pstmt.setInt(3, 93); pstmt.setString(4, "Chennai"); pstmt.executeUpdate();
            Savepoint sp1 = conn.setSavepoint("AfterFirstInsert");
            pstmt.setInt(1, 10); pstmt.setString(2, "Rahul"); pstmt.setInt(3, 68); pstmt.setString(4, "Vellore"); pstmt.executeUpdate();
            pstmt.setInt(1, 11); pstmt.setString(2, "Sneha"); pstmt.setInt(3, 74); pstmt.setString(4, "Madurai"); pstmt.executeUpdate();
            conn.rollback(sp1);
            conn.commit();
        } finally { conn.setAutoCommit(true); }
    }

    public static void transactionBatchInsertFive(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        Object[][] batchData = { {12,"Kiran",82,"Chennai"}, {13,"Nisha",90,"Coimbatore"}, {14,"Surya",96,"Tenkasi"}, {15,"Bala",77,"Salem"}, {16,"Anitha",85,"Madurai"} };
        try (PreparedStatement pstmt = conn.prepareStatement("INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)")) {
            for (Object[] r : batchData) {
                pstmt.setInt(1,(int)r[0]); pstmt.setString(2,(String)r[1]); pstmt.setInt(3,(int)r[2]); pstmt.setString(4,(String)r[3]);
                pstmt.addBatch();
            }
            pstmt.executeBatch();
            conn.commit();
        } finally { conn.setAutoCommit(true); }
    }

    public static void transactionDisplayTotalCount(Connection conn) throws SQLException {
        try (Statement stmt = conn.createStatement(); ResultSet rs = stmt.executeQuery("SELECT COUNT(*) AS total FROM student")) {
            if (rs.next()) System.out.println("Total Number of Students: " + rs.getInt("total"));
        }
    }

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD); Scanner sc = new Scanner(System.in)) {
            statementInsert(conn); statementDisplayAll(conn); statementUpdateArunMark(conn); statementDeleteById3(conn); statementDisplayAbove80(conn);
            preparedInsert(conn, sc); preparedUpdateMark(conn, sc); preparedDisplayById(conn, sc); preparedDisplayByCity(conn, sc); preparedDeleteById(conn, sc);
            callableInsertStudent(conn); callableUpdateMark(conn); callableDeleteStudent(conn); callableDisplayWithIn(conn); callableGetMarkOut(conn);
            transactionCommitTwoRecords(conn); transactionInsertAndRollback(conn); transactionSavepointRollback(conn); transactionBatchInsertFive(conn); transactionDisplayTotalCount(conn);
        }
    }
}`,
  11: `// Day 11 - Collection Framework Assignment (5 Real-World Scenarios)
import java.util.*;

public class CollectionAssignment {

    // 1. Student Management -> ArrayList
    public static void studentMarksArrayList() {
        ArrayList<Integer> marks = new ArrayList<>();
        marks.add(85); marks.add(92); marks.add(85); marks.add(78); marks.add(95);
        System.out.println("Collection: ArrayList<Integer> | All Marks: " + marks + " | index 2: " + marks.get(2));
    }

    // 2. Music Player -> LinkedList
    public static void musicPlayerLinkedList() {
        LinkedList<String> playlist = new LinkedList<>();
        playlist.add("Song A"); playlist.add("Song B"); playlist.add("Song C"); playlist.add("Song D"); playlist.add("Song E");
        playlist.addFirst("Intro Track");
        String removed = playlist.removeLast();
        ListIterator<String> nav = playlist.listIterator();
        System.out.println("Collection: LinkedList<String> | Removed: " + removed + " | Nav: " + nav.next() + " -> " + nav.next() + " <- " + nav.previous());
    }

    // 3. Multi-threaded Student Records -> Vector
    public static void threadSafeVector() {
        Vector<String> records = new Vector<>();
        records.add("101: Arun"); records.add("102: Divya"); records.add("103: Karthik"); records.add("104: Surya"); records.add("105: Meena");
        System.out.println("Collection: Vector<String> (Synchronized) | Records: " + records);
    }

    // 4. Unique Email Registration -> HashSet
    public static void uniqueEmailsHashSet() {
        HashSet<String> emails = new HashSet<>();
        emails.add("arun@mail.com"); emails.add("divya@mail.com"); emails.add("surya@mail.com"); emails.add("meena@mail.com"); emails.add("kavin@mail.com");
        boolean dupAdded = emails.add("surya@mail.com");
        System.out.println("Collection: HashSet<String> | Dup added? " + dupAdded + " | Unique (" + emails.size() + "): " + emails);
    }

    // 5. Text Editor Recent Operations -> Stack
    public static void textEditorStack() {
        Stack<String> history = new Stack<>();
        history.push("Type 'Hello'"); history.push("Bold Text"); history.push("Insert Image"); history.push("Add Heading"); history.push("Align Center");
        System.out.println("Collection: Stack<String> (LIFO) | Latest: " + history.peek() + " | Undo: " + history.pop());
    }

    public static void main(String[] args) {
        studentMarksArrayList();
        musicPlayerLinkedList();
        threadSafeVector();
        uniqueEmailsHashSet();
        textEditorStack();
    }
}`,
  12: `// Day 12 - Map Assignment (HashMap, LinkedHashMap & TreeMap)
import java.util.*;

public class MapAssignment {

    // Scenario 1: Employee Records -> HashMap
    public static void employeeRecordsHashMap() {
        Map<Integer, String> employees = new HashMap<>();
        employees.put(101, "Arun"); employees.put(102, "Divya"); employees.put(103, "Karthik");
        String previous = employees.put(102, "Surya");
        System.out.println("HashMap | Old replaced for 102: " + previous + " | Records: " + employees);
    }

    // Scenario 2: Customer Orders -> LinkedHashMap
    public static void customerOrdersLinkedHashMap() {
        Map<Integer, String> orders = new LinkedHashMap<>();
        orders.put(5001, "Laptop"); orders.put(5002, "Headphones"); orders.put(5003, "Keyboard");
        orders.put(5002, "Wireless Headphones");
        System.out.println("LinkedHashMap (Insertion Order): " + orders);
    }

    // Scenario 3: Student Roll Numbers -> TreeMap
    public static void studentRollTreeMap() {
        Map<Integer, String> students = new TreeMap<>();
        students.put(105, "Meena"); students.put(101, "Arun"); students.put(103, "Surya"); students.put(102, "Divya");
        System.out.println("TreeMap (Ascending Roll No): " + students);
    }

    public static void main(String[] args) {
        employeeRecordsHashMap();
        customerOrdersLinkedHashMap();
        studentRollTreeMap();
    }
}`
};
