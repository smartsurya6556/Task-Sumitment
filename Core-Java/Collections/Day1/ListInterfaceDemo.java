// Collections Day 1 - Collection Framework Hierarchy & List Interface (ArrayList, LinkedList)
import java.util.*;

public class ListInterfaceDemo {
    public static void main(String[] args) {
        // 1. ArrayList: Fast index access & duplicates allowed
        List<String> tasks = new ArrayList<>();
        tasks.add("Build API");
        tasks.add("Write Tests");
        tasks.add("Build API"); // Duplicate allowed
        System.out.println("ArrayList: " + tasks);
        System.out.println("Task at index 1: " + tasks.get(1));
        tasks.remove(1);
        System.out.println("After remove(1): " + tasks);

        // 2. LinkedList: Fast insertion/deletion at both ends
        LinkedList<String> queue = new LinkedList<>();
        queue.add("Task B");
        queue.addFirst("Urgent A");
        queue.addLast("Task C");
        String removed = queue.removeLast();
        System.out.println("Removed last: " + removed + " | LinkedList: " + queue);

        // 3. Sorting a List using Collections.sort()
        List<Integer> scores = new ArrayList<>(Arrays.asList(88, 72, 95, 88, 64));
        Collections.sort(scores);
        System.out.println("Sorted Scores: " + scores);
    }
}
