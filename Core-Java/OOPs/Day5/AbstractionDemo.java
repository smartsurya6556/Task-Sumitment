// OOPs Day 5 - Abstraction (Abstract Classes & Pure Interfaces)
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
}
