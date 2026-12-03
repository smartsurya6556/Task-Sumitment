// Collections Day 2 - Set Interface & Unique Elements (HashSet, LinkedHashSet, TreeSet)
import java.util.*;

public class SetInterfaceDemo {
    public static void main(String[] args) {
        // 1. HashSet: Unordered, rejects duplicates in O(1)
        Set<String> tags = new HashSet<>();
        tags.add("java");
        tags.add("sql");
        boolean dupAdded = tags.add("java");
        System.out.println("HashSet duplicate 'java' added? " + dupAdded);
        System.out.println("HashSet: " + tags);

        // 2. LinkedHashSet: Unique elements in exact insertion order
        Set<Integer> orderedIds = new LinkedHashSet<>(Arrays.asList(30, 10, 20, 10));
        System.out.println("LinkedHashSet (Insertion Order): " + orderedIds);

        // 3. TreeSet: Unique elements sorted in natural ascending order
        TreeSet<Integer> sortedScores = new TreeSet<>(orderedIds);
        System.out.println("TreeSet (Sorted): " + sortedScores);
        System.out.println("Lowest: " + sortedScores.first() + " | Highest: " + sortedScores.last());
    }
}
