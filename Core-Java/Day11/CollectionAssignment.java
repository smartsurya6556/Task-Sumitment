// Day 11 - Collection Framework Assignment (5 Real-World Scenarios)
// Each scenario adds a minimum of 5 records and demonstrates why the chosen collection fits.

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.ListIterator;
import java.util.Stack;
import java.util.Vector;

public class CollectionAssignment {

    // 1. Student Management: store marks, allow duplicates, index-based retrieval -> ArrayList
    public static void studentMarksArrayList() {
        ArrayList<Integer> marks = new ArrayList<>();
        marks.add(85);
        marks.add(92);
        marks.add(85); // Duplicate mark allowed
        marks.add(78);
        marks.add(95);

        System.out.println("Collection: ArrayList<Integer> (Allows duplicates + O(1) index access)");
        System.out.println("All Marks: " + marks);
        System.out.println("Mark at index 2: " + marks.get(2));
    }

    // 2. Music Player: add at beginning, remove from end, navigate songs -> LinkedList
    public static void musicPlayerLinkedList() {
        LinkedList<String> playlist = new LinkedList<>();
        playlist.add("Song A");
        playlist.add("Song B");
        playlist.add("Song C");
        playlist.add("Song D");
        playlist.add("Song E");

        playlist.addFirst("Intro Track"); // Add at beginning
        String removed = playlist.removeLast(); // Remove from end

        ListIterator<String> nav = playlist.listIterator();
        String first = nav.next();
        String second = nav.next();
        String back = nav.previous();

        System.out.println("Collection: LinkedList<String> (O(1) addFirst/removeLast + ListIterator)");
        System.out.println("Removed from end: " + removed);
        System.out.println("Navigated: " + first + " -> " + second + " <- " + back);
        System.out.println("Playlist: " + playlist);
    }

    // 3. Multi-threaded Student Records: synchronized collection methods -> Vector
    public static void threadSafeVector() {
        Vector<String> records = new Vector<>();
        records.add("101: Arun");
        records.add("102: Divya");
        records.add("103: Karthik");
        records.add("104: Surya");
        records.add("105: Meena");

        System.out.println("Collection: Vector<String> (Built-in synchronized methods for multi-threading)");
        System.out.println("Thread-Safe Records (" + records.size() + "): " + records);
    }

    // 4. Registration System: no duplicate email addresses -> HashSet
    public static void uniqueEmailsHashSet() {
        HashSet<String> emails = new HashSet<>();
        emails.add("arun@mail.com");
        emails.add("divya@mail.com");
        emails.add("surya@mail.com");
        emails.add("meena@mail.com");
        emails.add("kavin@mail.com");
        boolean dupAdded = emails.add("surya@mail.com"); // Duplicate rejected

        System.out.println("Collection: HashSet<String> (Rejects duplicates automatically)");
        System.out.println("Duplicate 'surya@mail.com' added? " + dupAdded);
        System.out.println("Unique Registered Emails (" + emails.size() + "): " + emails);
    }

    // 5. Text Editor: maintain recent operations & retrieve latest first (LIFO) -> Stack
    public static void textEditorStack() {
        Stack<String> history = new Stack<>();
        history.push("Type 'Hello'");
        history.push("Bold Text");
        history.push("Insert Image");
        history.push("Add Heading");
        history.push("Align Center");

        System.out.println("Collection: Stack<String> (LIFO: latest operation retrieved first)");
        System.out.println("Latest Operation (peek): " + history.peek());
        System.out.println("Undo (pop): " + history.pop());
        System.out.println("Remaining Operations: " + history);
    }

    public static void main(String[] args) {
        System.out.println("=== 1. Student Marks (ArrayList) ===");
        studentMarksArrayList();

        System.out.println("\n=== 2. Music Player (LinkedList) ===");
        musicPlayerLinkedList();

        System.out.println("\n=== 3. Multi-Thread Records (Vector) ===");
        threadSafeVector();

        System.out.println("\n=== 4. Unique Emails (HashSet) ===");
        uniqueEmailsHashSet();

        System.out.println("\n=== 5. Text Editor History (Stack) ===");
        textEditorStack();
    }
}
