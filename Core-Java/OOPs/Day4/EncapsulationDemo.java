// OOPs Day 4 - Encapsulation, Data Hiding, Getters & Setters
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
}
