// Day 9 - String Assignment (5 Core String Problems)
// package Tasks; // Uncomment if running inside IDE package 'Tasks'

public class StringAssignment {

    // Q1. First Non-Repeated Character
    // Input: "swiss" -> Expected Output: w
    public static void firstNonRepeatedChar(String str) {
        int[] freq = new int[256];
        for (int i = 0; i < str.length(); i++) {
            freq[str.charAt(i)]++;
        }

        char result = '\0';
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (freq[ch] == 1) {
                result = ch;
                break;
            }
        }

        System.out.println("Input: " + str);
        if (result != '\0') {
            System.out.println("First Non-Repeated Character: " + result);
        } else {
            System.out.println("No non-repeated character found.");
        }
    }

    // Q2. Remove Duplicate Characters (maintaining original order)
    // Input: "programming" -> Expected Output: progamin
    public static void removeDuplicates(String str) {
        boolean[] seen = new boolean[256];
        StringBuilder result = new StringBuilder();

        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (!seen[ch]) {
                seen[ch] = true;
                result.append(ch);
            }
        }

        System.out.println("Input: " + str);
        System.out.println("After Removing Duplicates: " + result.toString());
    }

    // Q3. Check Anagram
    // Input: "listen", "silent" -> Expected Output: Anagram
    public static void checkAnagram(String s1, String s2) {
        String a = s1.replaceAll("\\s+", "").toLowerCase();
        String b = s2.replaceAll("\\s+", "").toLowerCase();

        boolean isAnagram = true;
        if (a.length() != b.length()) {
            isAnagram = false;
        } else {
            int[] counts = new int[256];
            for (int i = 0; i < a.length(); i++) {
                counts[a.charAt(i)]++;
                counts[b.charAt(i)]--;
            }
            for (int c : counts) {
                if (c != 0) {
                    isAnagram = false;
                    break;
                }
            }
        }

        System.out.println("Input: " + s1 + ", " + s2);
        System.out.println("Output: " + (isAnagram ? "Anagram" : "Not Anagram"));
    }

    // Q4. Reverse Each Word (without changing word order)
    // Input: "Java is easy" -> Expected Output: avaJ si ysae
    public static void reverseEachWord(String sentence) {
        String[] words = sentence.split(" ");
        StringBuilder output = new StringBuilder();

        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            StringBuilder rev = new StringBuilder();
            for (int j = word.length() - 1; j >= 0; j--) {
                rev.append(word.charAt(j));
            }
            output.append(rev);
            if (i < words.length - 1) {
                output.append(" ");
            }
        }

        System.out.println("Input: " + sentence);
        System.out.println("Output: " + output.toString());
    }

    // Q5. Find the Second Most Repeated Character
    // Input: "aabbcccdddd" -> Expected Output: c (frequency: 3)
    public static void secondMostRepeatedChar(String str) {
        int[] freq = new int[256];
        for (int i = 0; i < str.length(); i++) {
            freq[str.charAt(i)]++;
        }

        int firstMax = 0, secondMax = 0;
        char firstChar = '\0', secondChar = '\0';

        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            int f = freq[ch];
            if (f == 0 || ch == firstChar || ch == secondChar) {
                continue;
            }
            if (f > firstMax) {
                secondMax = firstMax;
                secondChar = firstChar;
                firstMax = f;
                firstChar = ch;
            } else if (f > secondMax && f < firstMax) {
                secondMax = f;
                secondChar = ch;
            }
        }

        System.out.println("Input: " + str);
        if (secondChar != '\0') {
            System.out.println("Second Most Repeated Character: " + secondChar + " (frequency: " + secondMax + ")");
        } else {
            System.out.println("No second most repeated character found.");
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Q1. First Non-Repeated Character ===");
        firstNonRepeatedChar("swiss");

        System.out.println("\n=== Q2. Remove Duplicate Characters ===");
        removeDuplicates("programming");

        System.out.println("\n=== Q3. Check Anagram ===");
        checkAnagram("listen", "silent");

        System.out.println("\n=== Q4. Reverse Each Word ===");
        reverseEachWord("Java is easy");

        System.out.println("\n=== Q5. Find the Second Most Repeated Character ===");
        secondMostRepeatedChar("aabbcccdddd");
    }
}
