// OOPs Day 2 - Inheritance & Subclassing (Single, Multilevel, Hierarchical)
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
}
