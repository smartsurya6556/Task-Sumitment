// CORE-COLLECTIONS Days 1 - 3 Live Code Reader & Execution Trace Presets
window.COLLECTIONS_LIVE_TRACES = {
  1: {
    title: 'Collections Day 1: Hierarchy & List Interface (ArrayList, LinkedList)',
    language: 'java',
    tasks: [
      {
        label: '1. ArrayList (Indexed & Duplicates)',
        title: 'ArrayList<String> Add, Get & Remove',
        blockNames: { 0: '1. Create List (Red)', 1: '2. Add Items (Amber)', 2: '3. Index Ops (Sky)', 3: '4. Output (Emerald)' },
        code: `List<String> tasks = new ArrayList<>();
tasks.add("Build API");
tasks.add("Write Tests");
tasks.add("Build API"); // Duplicate allowed
tasks.remove(1);
System.out.println("Index 0: " + tasks.get(0));
System.out.println("List: " + tasks);`,
        lineBlocks: [0, 1, 1, 1, 2, 3, 3],
        steps: [
          { line: 4, nextLine: 5, block: 1, note: 'Added 3 items (duplicate "Build API" allowed)', vars: { size: 3 }, ui: [{ label: 'ArrayList', value: '[Build API, Write Tests, Build API]', block: 1 }], console: [] },
          { line: 5, nextLine: 6, block: 2, note: 'remove(1) removes "Write Tests" and shifts index 2 -> 1', vars: { size: 2 }, ui: [{ label: 'After remove(1)', value: '[Build API, Build API]', block: 2 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'get(0) returns "Build API"', vars: { 'get(0)': 'Build API' }, ui: [{ label: 'List Output', value: '[Build API, Build API]', block: 3 }], console: ['Index 0: Build API', 'List: [Build API, Build API]'] }
        ]
      },
      {
        label: '2. LinkedList (Deque Ops)',
        title: 'addFirst, addLast & removeLast',
        blockNames: { 0: '1. Create Deque (Red)', 1: '2. End Insertions (Amber)', 2: '3. Remove End (Sky)', 3: '4. Output (Emerald)' },
        code: `LinkedList<String> queue = new LinkedList<>();
queue.add("Task B");
queue.addFirst("Urgent A");
queue.addLast("Task C");
String last = queue.removeLast();
System.out.println("Removed: " + last + " | Queue: " + queue);`,
        lineBlocks: [0, 1, 1, 1, 2, 3],
        steps: [
          { line: 4, nextLine: 5, block: 1, note: 'Order becomes ["Urgent A", "Task B", "Task C"]', vars: { size: 3 }, ui: [{ label: 'Deque', value: '[Urgent A, Task B, Task C]', block: 1 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'removeLast() pops "Task C"', vars: { last: 'Task C' }, ui: [{ label: 'Final Queue', value: '[Urgent A, Task B]', block: 3 }], console: ['Removed: Task C | Queue: [Urgent A, Task B]'] }
        ]
      }
    ]
  },
  2: {
    title: 'Collections Day 2: Set Interface (HashSet, LinkedHashSet, TreeSet)',
    language: 'java',
    tasks: [
      {
        label: '1. HashSet (No Duplicates)',
        title: 'Automatic Duplicate Rejection',
        blockNames: { 0: '1. Init HashSet (Red)', 1: '2. Add Elements (Amber)', 2: '3. Duplicate Test (Sky)', 3: '4. Output (Emerald)' },
        code: `Set<String> tags = new HashSet<>();
tags.add("java");
tags.add("sql");
boolean added = tags.add("java"); // false!
System.out.println("Dup added? " + added + " | Set: " + tags);`,
        lineBlocks: [0, 1, 1, 2, 3],
        steps: [
          { line: 4, nextLine: 5, block: 2, note: 'tags.add("java") returns false because "java" already exists', vars: { added: false, size: 2 }, ui: [{ label: 'HashSet.add("java")', value: 'false (Ignored)', block: 2 }], console: [] },
          { line: 5, nextLine: 5, block: 3, note: 'Set retains only unique items [java, sql]', vars: { size: 2 }, ui: [{ label: 'Unique Set', value: '[java, sql]', block: 3 }], console: ['Dup added? false | Set: [java, sql]'] }
        ]
      },
      {
        label: '2. LinkedHashSet vs TreeSet',
        title: 'Insertion Order vs Sorted Order',
        blockNames: { 0: '1. Init Sets (Red)', 1: '2. LinkedHashSet (Amber)', 2: '3. TreeSet Sort (Sky)', 3: '4. Output (Emerald)' },
        code: `Set<Integer> linked = new LinkedHashSet<>(Arrays.asList(30, 10, 20, 10));
TreeSet<Integer> sorted = new TreeSet<>(linked);
System.out.println("Insertion Order: " + linked);
System.out.println("Sorted TreeSet: " + sorted + " | Min=" + sorted.first());`,
        lineBlocks: [1, 2, 3, 3],
        steps: [
          { line: 1, nextLine: 2, block: 1, note: 'LinkedHashSet keeps [30, 10, 20] (duplicate 10 dropped)', vars: { linked: '[30, 10, 20]' }, ui: [{ label: 'LinkedHashSet', value: '[30, 10, 20]', block: 1 }], console: [] },
          { line: 4, nextLine: 4, block: 3, note: 'TreeSet sorts ascending [10, 20, 30], first() = 10', vars: { sorted: '[10, 20, 30]', min: 10 }, ui: [{ label: 'TreeSet', value: '[10, 20, 30] (Min=10)', block: 3 }], console: ['Insertion Order: [30, 10, 20]', 'Sorted TreeSet: [10, 20, 30] | Min=10'] }
        ]
      }
    ]
  },
  3: {
    title: 'Collections Day 3: Map Interface (HashMap, LinkedHashMap, TreeMap)',
    language: 'java',
    tasks: [
      {
        label: '1. HashMap Frequency Count',
        title: 'getOrDefault() Word Counter',
        blockNames: { 0: '1. Words & Map (Red)', 1: '2. Loop Words (Amber)', 2: '3. getOrDefault (Sky)', 3: '4. Output (Emerald)' },
        code: `String[] words = {"java", "sql", "java", "css"};
Map<String, Integer> freq = new HashMap<>();
for (String w : words) {
    freq.put(w, freq.getOrDefault(w, 0) + 1);
}
System.out.println("Frequency: " + freq);`,
        lineBlocks: [0, 0, 1, 2, 1, 3],
        steps: [
          { line: 4, nextLine: 6, block: 2, note: 'Increment count for each word -> java=2, sql=1, css=1', vars: { java: 2, sql: 1, css: 1 }, ui: [{ label: 'Word Counts', value: 'java:2, sql:1, css:1', block: 2 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Print frequency map', vars: { size: 3 }, ui: [{ label: 'HashMap', value: '{java=2, sql=1, css=1}', block: 3 }], console: ['Frequency: {java=2, sql=1, css=1}'] }
        ]
      },
      {
        label: '2. LinkedHashMap & TreeMap',
        title: 'Insertion Order vs Ascending Keys',
        blockNames: { 0: '1. Put Entries (Red)', 1: '2. LinkedHashMap (Amber)', 2: '3. TreeMap (Sky)', 3: '4. Output (Emerald)' },
        code: `Map<Integer, String> ordered = new LinkedHashMap<>();
ordered.put(3, "Three"); ordered.put(1, "One"); ordered.put(2, "Two");
Map<Integer, String> sorted = new TreeMap<>(ordered);
System.out.println("Insertion: " + ordered);
System.out.println("Sorted Keys: " + sorted);`,
        lineBlocks: [0, 1, 2, 3, 3],
        steps: [
          { line: 5, nextLine: 5, block: 3, note: 'LinkedHashMap preserves 3,1,2; TreeMap sorts 1,2,3', vars: { linked: '3->1->2', tree: '1->2->3' }, ui: [{ label: 'LinkedHashMap', value: '{3=Three, 1=One, 2=Two}', block: 1 }, { label: 'TreeMap', value: '{1=One, 2=Two, 3=Three}', block: 3 }], console: ['Insertion: {3=Three, 1=One, 2=Two}', 'Sorted Keys: {1=One, 2=Two, 3=Three}'] }
        ]
      }
    ]
  }
};
