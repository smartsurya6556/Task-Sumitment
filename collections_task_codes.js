// Preloaded Java Source Code Dataset for CORE-COLLECTIONS (Days 1 - 3)
window.COLLECTIONS_TASK_CODES = {
  1: `// Collections Day 1 - Collection Framework Hierarchy & List Interface (ArrayList, LinkedList)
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
}`,
  2: `// Collections Day 2 - Set Interface & Unique Elements (HashSet, LinkedHashSet, TreeSet)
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
}`,
  3: `// Collections Day 3 - Map Interface & Key-Value Pairs (HashMap, LinkedHashMap, TreeMap)
import java.util.*;

public class MapInterfaceDemo {
    public static void main(String[] args) {
        // 1. HashMap: Word frequency counter
        String[] words = {"java", "sql", "java", "css"};
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }
        System.out.println("HashMap Frequency: " + freq);

        // 2. LinkedHashMap: Preserves insertion order
        Map<Integer, String> ordered = new LinkedHashMap<>();
        ordered.put(3, "Three");
        ordered.put(1, "One");
        ordered.put(2, "Two");
        System.out.println("LinkedHashMap (Insertion): " + ordered);

        // 3. TreeMap: Sorts keys automatically in ascending order
        Map<Integer, String> sorted = new TreeMap<>(ordered);
        System.out.println("TreeMap (Sorted Keys): " + sorted);
    }
}`
};
