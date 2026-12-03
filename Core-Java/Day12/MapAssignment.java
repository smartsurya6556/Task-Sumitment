// Day 12 - Map Assignment (HashMap, LinkedHashMap & TreeMap)

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class MapAssignment {

    // Scenario 1: Employee Records (Unique ID, Replace on Existing ID) -> HashMap
    public static void employeeRecordsHashMap() {
        Map<Integer, String> employees = new HashMap<>();
        employees.put(101, "Arun");
        employees.put(102, "Divya");
        employees.put(103, "Karthik");

        // Re-inserting existing Employee ID 102 replaces the old name
        String previous = employees.put(102, "Surya");

        System.out.println("1. Map: HashMap<Integer, String> | Duplicate keys allowed? No");
        System.out.println("Old name replaced for ID 102: " + previous);
        System.out.println("Employee Records: " + employees);
    }

    // Scenario 2: E-Commerce Customer Orders (Preserve Insertion Order) -> LinkedHashMap
    public static void customerOrdersLinkedHashMap() {
        Map<Integer, String> orders = new LinkedHashMap<>();
        orders.put(5001, "Laptop");
        orders.put(5002, "Headphones");
        orders.put(5003, "Keyboard");

        // Duplicate order ID updates value while keeping original insertion order
        orders.put(5002, "Wireless Headphones");

        System.out.println("2. Map: LinkedHashMap<Integer, String> | Insertion order maintained? Yes");
        System.out.println("Orders in placed order: " + orders);
    }

    // Scenario 3: College Student Roll Numbers (Ascending Key Order) -> TreeMap
    public static void studentRollTreeMap() {
        Map<Integer, String> students = new TreeMap<>();
        students.put(105, "Meena");
        students.put(101, "Arun");
        students.put(103, "Surya");
        students.put(102, "Divya");

        System.out.println("3. Map: TreeMap<Integer, String> | Sorted ascending via Red-Black Tree | Duplicate keys? No");
        System.out.println("Students (Ascending Roll No): " + students);
    }

    public static void main(String[] args) {
        System.out.println("=== Scenario 1: Employee Records (HashMap) ===");
        employeeRecordsHashMap();

        System.out.println("\n=== Scenario 2: Customer Orders (LinkedHashMap) ===");
        customerOrdersLinkedHashMap();

        System.out.println("\n=== Scenario 3: Student Roll Numbers (TreeMap) ===");
        studentRollTreeMap();
    }
}
