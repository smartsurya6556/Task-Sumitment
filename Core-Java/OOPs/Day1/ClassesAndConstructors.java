// OOPs Day 1 - Classes, Objects, State, Behavior & Constructors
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
}
