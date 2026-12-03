// Collections Day 3 - Map Interface & Key-Value Pairs (HashMap, LinkedHashMap, TreeMap)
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
}
