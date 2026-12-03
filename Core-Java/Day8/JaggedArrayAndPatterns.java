// Day 8 - Jagged Arrays & 20 Essential Java Pattern Programs
// package Tasks; // Uncomment if running inside IDE package 'Tasks'
import java.util.Arrays;
import java.util.Scanner;

public class JaggedArrayAndPatterns {

    // =========================================================================
    // PART A: JAGGED ARRAY PROBLEMS (RAGGED 2D ARRAYS)
    // =========================================================================

    // J1. Basic Jagged Array (Uneven Column Sizes per Row)
    public static void basicJaggedArrayDemo() {
        System.out.println("\n------------------------------------------------------------");
        System.out.println("  J1. Basic Jagged Array (Variable Column Lengths)");
        System.out.println("------------------------------------------------------------");

        int[][] jagged = new int[3][];
        jagged[0] = new int[] { 10, 20 };
        jagged[1] = new int[] { 30, 40, 50, 60 };
        jagged[2] = new int[] { 70, 80, 90 };

        int totalElements = 0;
        for (int i = 0; i < jagged.length; i++) {
            int rowSum = 0;
            System.out.print("Row " + i + " (len=" + jagged[i].length + "): ");
            for (int j = 0; j < jagged[i].length; j++) {
                System.out.print(jagged[i][j] + " ");
                rowSum += jagged[i][j];
                totalElements++;
            }
            System.out.println("| Row Sum = " + rowSum);
        }
        System.out.println("Total Elements Stored: " + totalElements);
    }

    // J2. Dynamic Triangular Jagged Array (Pattern Built in Jagged Memory)
    public static void dynamicTriangleJaggedArray(int n) {
        System.out.println("\n------------------------------------------------------------");
        System.out.println("  J2. Dynamic Triangular Jagged Array (n = " + n + ")");
        System.out.println("------------------------------------------------------------");

        int[][] triangle = new int[n][];
        int counter = 1;

        for (int i = 0; i < n; i++) {
            triangle[i] = new int[i + 1]; // Dynamic column allocation per row
            for (int j = 0; j < triangle[i].length; j++) {
                triangle[i][j] = counter++;
            }
        }

        for (int i = 0; i < triangle.length; i++) {
            System.out.print("arr[" + i + "] -> ");
            for (int val : triangle[i]) {
                System.out.printf("%-3d ", val);
            }
            System.out.println();
        }
    }

    // J3. Student Batch Scores (Real-World Jagged Array Scenario)
    public static void studentBatchJaggedMarks() {
        System.out.println("\n------------------------------------------------------------");
        System.out.println("  J3. Student Batch Marks (Jagged Array Analytics)");
        System.out.println("------------------------------------------------------------");

        int[][] batchMarks = {
            { 88, 92, 79 },             // Batch 1: 3 students
            { 95, 84, 91, 76, 89 },     // Batch 2: 5 students
            { 82, 94 }                  // Batch 3: 2 students
        };

        for (int b = 0; b < batchMarks.length; b++) {
            int max = batchMarks[b][0];
            int sum = 0;
            for (int mark : batchMarks[b]) {
                if (mark > max) max = mark;
                sum += mark;
            }
            double avg = (double) sum / batchMarks[b].length;
            System.out.printf("Batch %d (%d students): %s | Top: %d | Avg: %.2f%n",
                    b + 1, batchMarks[b].length, Arrays.toString(batchMarks[b]), max, avg);
        }
    }

    // =========================================================================
    // PART B: ALL 20 IMPORTANT JAVA PATTERN PROGRAMS
    // =========================================================================

    // 1. Square Hollow Pattern
    public static void squareHollowPattern(int n) {
        System.out.println("\n[1] Square Hollow Pattern (n=" + n + ")");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i == 0 || j == 0 || i == n - 1 || j == n - 1) {
                    System.out.print("* ");
                } else {
                    System.out.print("  ");
                }
            }
            System.out.println();
        }
    }

    // 2. Number Triangular
    public static void numberTriangular(int n) {
        System.out.println("\n[2] Number Triangular (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print(" ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print(i + " ");
            }
            System.out.println();
        }
    }

    // 3. Number Increasing Pyramid
    public static void numberIncreasingPyramid(int n) {
        System.out.println("\n[3] Number Increasing Pyramid (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }

    // 4. Number Increasing Reverse Pyramid
    public static void numberIncreasingReversePyramid(int n) {
        System.out.println("\n[4] Number Increasing Reverse Pyramid (n=" + n + ")");
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }

    // 5. Number Changing Pyramid
    public static void numberChangingPyramid(int n) {
        System.out.println("\n[5] Number Changing Pyramid (n=" + n + ")");
        int num = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println();
        }
    }

    // 6. Zero-One Triangle
    public static void zeroOneTriangle(int n) {
        System.out.println("\n[6] Zero-One Triangle (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                if ((i + j) % 2 == 0) {
                    System.out.print("1 ");
                } else {
                    System.out.print("0 ");
                }
            }
            System.out.println();
        }
    }

    // 7. Palindrome Triangular
    public static void palindromeTriangular(int n) {
        System.out.println("\n[7] Palindrome Triangular (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= 2 * (n - i); s++) {
                System.out.print(" ");
            }
            for (int j = i; j >= 1; j--) {
                System.out.print(j + " ");
            }
            for (int j = 2; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }

    // 8. Rhombus Pattern
    public static void rhombusPattern(int n) {
        System.out.println("\n[8] Rhombus Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) {
                System.out.print(" ");
            }
            for (int j = 1; j <= n; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 9. Diamond Pattern
    public static void diamondPattern(int n) {
        System.out.println("\n[9] Diamond Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print(" ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print(" ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 10. Butterfly Star Pattern
    public static void butterflyStarPattern(int n) {
        System.out.println("\n[10] Butterfly Star Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            for (int s = 1; s <= 2 * (n - i); s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            for (int s = 1; s <= 2 * (n - i); s++) System.out.print("  ");
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
    }

    // 11. Square Fill Pattern
    public static void squareFillPattern(int n) {
        System.out.println("\n[11] Square Fill Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 12. Right Half Pyramid
    public static void rightHalfPyramid(int n) {
        System.out.println("\n[12] Right Half Pyramid (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 13. Reverse Right Half Pyramid
    public static void reverseRightHalfPyramid(int n) {
        System.out.println("\n[13] Reverse Right Half Pyramid (n=" + n + ")");
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 14. Left Half Pyramid
    public static void leftHalfPyramid(int n) {
        System.out.println("\n[14] Left Half Pyramid (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print("  ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 15. Reverse Left Half Pyramid
    public static void reverseLeftHalfPyramid(int n) {
        System.out.println("\n[15] Reverse Left Half Pyramid (n=" + n + ")");
        for (int i = n; i >= 1; i--) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print("  ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 16. K Pattern
    public static void kPattern(int n) {
        System.out.println("\n[16] K Pattern (n=" + n + ")");
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
        for (int i = 2; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 17. Triangle Star Pattern
    public static void triangleStarPattern(int n) {
        System.out.println("\n[17] Triangle Star Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print(" ");
            }
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }

    // 18. Reverse Number Triangle Pattern
    public static void reverseNumberTrianglePattern(int n) {
        System.out.println("\n[18] Reverse Number Triangle Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) {
                System.out.print(" ");
            }
            for (int j = i; j <= n; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }

    // 19. Mirror Image Triangle Pattern
    public static void mirrorImageTrianglePattern(int n) {
        System.out.println("\n[19] Mirror Image Triangle Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = i; j <= n; j++) System.out.print(j + " ");
            System.out.println();
        }
        for (int i = n - 1; i >= 1; i--) {
            for (int s = 1; s < i; s++) System.out.print(" ");
            for (int j = i; j <= n; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    // 20. Hollow Triangle Pattern
    public static void hollowTrianglePattern(int n) {
        System.out.println("\n[20] Hollow Triangle Pattern (n=" + n + ")");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) {
                System.out.print(" ");
            }
            for (int k = 1; k <= 2 * i - 1; k++) {
                if (k == 1 || k == 2 * i - 1 || (i == n && k % 2 == 1)) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }
    }

    public static void runAllPatterns(int n) {
        squareHollowPattern(n);
        numberTriangular(n);
        numberIncreasingPyramid(n);
        numberIncreasingReversePyramid(n);
        numberChangingPyramid(n);
        zeroOneTriangle(n);
        palindromeTriangular(n);
        rhombusPattern(n);
        diamondPattern(n);
        butterflyStarPattern(n);
        squareFillPattern(n);
        rightHalfPyramid(n);
        reverseRightHalfPyramid(n);
        leftHalfPyramid(n);
        reverseLeftHalfPyramid(n);
        kPattern(n);
        triangleStarPattern(n);
        reverseNumberTrianglePattern(n);
        mirrorImageTrianglePattern(n);
        hollowTrianglePattern(n);
    }

    // =========================================================================
    // Main Method: Interactive Console Menu
    // =========================================================================
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = 5;

        System.out.println("============================================================");
        System.out.println("  Core Java - Day 8: Jagged Arrays & 20 Essential Patterns  ");
        System.out.println("============================================================");

        boolean running = true;
        while (running) {
            System.out.println("\nSelect an option (Current Pattern Rows n = " + rows + "):");
            System.out.println("  1. Run All 3 Jagged Array Tasks");
            System.out.println("  2. Run All 20 Pattern Programs");
            System.out.println("  3. Run Specific Pattern (1 - 20)");
            System.out.println("  4. Change Pattern Size (n)");
            System.out.println("  5. Run Everything (Jagged Arrays + All 20 Patterns)");
            System.out.println("  6. Exit");
            System.out.print("Enter choice (1-6): ");

            String choice = sc.nextLine().trim();
            switch (choice) {
                case "1":
                    basicJaggedArrayDemo();
                    dynamicTriangleJaggedArray(rows);
                    studentBatchJaggedMarks();
                    break;
                case "2":
                    runAllPatterns(rows);
                    break;
                case "3":
                    System.out.print("Enter pattern number (1-20): ");
                    try {
                        int p = Integer.parseInt(sc.nextLine().trim());
                        switch (p) {
                            case 1: squareHollowPattern(rows); break;
                            case 2: numberTriangular(rows); break;
                            case 3: numberIncreasingPyramid(rows); break;
                            case 4: numberIncreasingReversePyramid(rows); break;
                            case 5: numberChangingPyramid(rows); break;
                            case 6: zeroOneTriangle(rows); break;
                            case 7: palindromeTriangular(rows); break;
                            case 8: rhombusPattern(rows); break;
                            case 9: diamondPattern(rows); break;
                            case 10: butterflyStarPattern(rows); break;
                            case 11: squareFillPattern(rows); break;
                            case 12: rightHalfPyramid(rows); break;
                            case 13: reverseRightHalfPyramid(rows); break;
                            case 14: leftHalfPyramid(rows); break;
                            case 15: reverseLeftHalfPyramid(rows); break;
                            case 16: kPattern(rows); break;
                            case 17: triangleStarPattern(rows); break;
                            case 18: reverseNumberTrianglePattern(rows); break;
                            case 19: mirrorImageTrianglePattern(rows); break;
                            case 20: hollowTrianglePattern(rows); break;
                            default: System.out.println("Please enter a valid number between 1 and 20.");
                        }
                    } catch (NumberFormatException e) {
                        System.out.println("Invalid number format.");
                    }
                    break;
                case "4":
                    System.out.print("Enter new row size (3-10): ");
                    try {
                        int newRows = Integer.parseInt(sc.nextLine().trim());
                        if (newRows >= 3 && newRows <= 10) {
                            rows = newRows;
                            System.out.println("Row size updated to n = " + rows);
                        } else {
                            System.out.println("Please enter a value between 3 and 10.");
                        }
                    } catch (NumberFormatException e) {
                        System.out.println("Invalid number format.");
                    }
                    break;
                case "5":
                    basicJaggedArrayDemo();
                    dynamicTriangleJaggedArray(rows);
                    studentBatchJaggedMarks();
                    runAllPatterns(rows);
                    break;
                case "6":
                    System.out.println("Exiting Day 8 Assignment. Happy Coding!");
                    running = false;
                    break;
                default:
                    System.out.println("Invalid choice! Enter 1 to 6.");
            }
        }
        sc.close();
    }
}
