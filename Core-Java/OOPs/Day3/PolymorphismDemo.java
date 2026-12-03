// OOPs Day 3 - Polymorphism (Method Overloading vs Method Overriding)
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
}
