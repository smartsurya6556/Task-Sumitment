// Day 10 - JDBC Assignment (Statement, PreparedStatement, CallableStatement & Transactions)
// Database Table Schema & Stored Procedures (MySQL / PostgreSQL Reference):
/*
CREATE TABLE student (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    mark INT,
    city VARCHAR(30)
);

-- C. Stored Procedures for CallableStatement:
DELIMITER //
CREATE PROCEDURE sp_insert_student(IN p_id INT, IN p_name VARCHAR(50), IN p_mark INT, IN p_city VARCHAR(30))
BEGIN
    INSERT INTO student (id, name, mark, city) VALUES (p_id, p_name, p_mark, p_city);
END //

CREATE PROCEDURE sp_update_mark(IN p_id INT, IN p_mark INT)
BEGIN
    UPDATE student SET mark = p_mark WHERE id = p_id;
END //

CREATE PROCEDURE sp_delete_student(IN p_id INT)
BEGIN
    DELETE FROM student WHERE id = p_id;
END //

CREATE PROCEDURE sp_display_student(IN p_id INT)
BEGIN
    SELECT id, name, mark, city FROM student WHERE id = p_id;
END //

CREATE PROCEDURE sp_get_student_mark(IN p_id INT, OUT p_mark INT)
BEGIN
    SELECT mark INTO p_mark FROM student WHERE id = p_id;
END //
DELIMITER ;
*/

import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Savepoint;
import java.sql.Statement;
import java.sql.Types;
import java.util.Scanner;

public class JDBCAssignment {

    private static final String URL = "jdbc:mysql://localhost:3306/school_db";
    private static final String USER = "root";
    private static final String PASSWORD = "password";

    // =========================================================================
    // A. STATEMENT (1 - 5)
    // =========================================================================

    // A1. Insert a new student record
    public static void statementInsert(Connection conn) throws SQLException {
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (4, 'Divya', 91, 'Madurai')";
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate(sql);
            System.out.println("Inserted " + rows + " record via Statement.");
        }
    }

    // A2. Display all student records
    public static void statementDisplayAll(Connection conn) throws SQLException {
        String sql = "SELECT id, name, mark, city FROM student";
        try (Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {
            System.out.println("ID | Name | Mark | City");
            while (rs.next()) {
                System.out.println(
                    rs.getInt("id") + " | " +
                    rs.getString("name") + " | " +
                    rs.getInt("mark") + " | " +
                    rs.getString("city")
                );
            }
        }
    }

    // A3. Update Arun's mark to 95
    public static void statementUpdateArunMark(Connection conn) throws SQLException {
        String sql = "UPDATE student SET mark = 95 WHERE name = 'Arun'";
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate(sql);
            System.out.println("Updated Arun's mark to 95. Rows affected: " + rows);
        }
    }

    // A4. Delete student with ID 3
    public static void statementDeleteById3(Connection conn) throws SQLException {
        String sql = "DELETE FROM student WHERE id = 3";
        try (Statement stmt = conn.createStatement()) {
            int rows = stmt.executeUpdate(sql);
            System.out.println("Deleted student with ID 3. Rows affected: " + rows);
        }
    }

    // A5. Display students who scored above 80
    public static void statementDisplayAbove80(Connection conn) throws SQLException {
        String sql = "SELECT id, name, mark, city FROM student WHERE mark > 80";
        try (Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {
            System.out.println("Students scoring above 80:");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
            }
        }
    }

    // =========================================================================
    // B. PREPARED STATEMENT (1 - 5)
    // =========================================================================

    // B1. Accept student ID, name, mark and city using Scanner and insert the record
    public static void preparedInsert(Connection conn, Scanner sc) throws SQLException {
        System.out.print("Enter ID, Name, Mark, City: ");
        int id = sc.nextInt();
        String name = sc.next();
        int mark = sc.nextInt();
        String city = sc.next();

        String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            pstmt.setString(2, name);
            pstmt.setInt(3, mark);
            pstmt.setString(4, city);
            int rows = pstmt.executeUpdate();
            System.out.println("PreparedStatement inserted " + rows + " record.");
        }
    }

    // B2. Accept student ID and update the mark
    public static void preparedUpdateMark(Connection conn, Scanner sc) throws SQLException {
        System.out.print("Enter Student ID and New Mark: ");
        int id = sc.nextInt();
        int newMark = sc.nextInt();

        String sql = "UPDATE student SET mark = ? WHERE id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, newMark);
            pstmt.setInt(2, id);
            int rows = pstmt.executeUpdate();
            System.out.println("Updated ID " + id + " mark to " + newMark + " (rows: " + rows + ")");
        }
    }

    // B3. Accept student ID and display student details
    public static void preparedDisplayById(Connection conn, Scanner sc) throws SQLException {
        System.out.print("Enter Student ID: ");
        int id = sc.nextInt();

        String sql = "SELECT id, name, mark, city FROM student WHERE id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    System.out.println(rs.getInt("id") + " | " + rs.getString("name") +
                        " | " + rs.getInt("mark") + " | " + rs.getString("city"));
                } else {
                    System.out.println("Student not found for ID: " + id);
                }
            }
        }
    }

    // B4. Accept city and display students from that city
    public static void preparedDisplayByCity(Connection conn, Scanner sc) throws SQLException {
        System.out.print("Enter City: ");
        String city = sc.next();

        String sql = "SELECT id, name, mark, city FROM student WHERE city = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, city);
            try (ResultSet rs = pstmt.executeQuery()) {
                System.out.println("Students from " + city + ":");
                while (rs.next()) {
                    System.out.println(rs.getInt("id") + " | " + rs.getString("name") + " | " + rs.getInt("mark"));
                }
            }
        }
    }

    // B5. Accept student ID and delete the record
    public static void preparedDeleteById(Connection conn, Scanner sc) throws SQLException {
        System.out.print("Enter Student ID to delete: ");
        int id = sc.nextInt();

        String sql = "DELETE FROM student WHERE id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            int rows = pstmt.executeUpdate();
            System.out.println("Deleted student ID " + id + " (rows: " + rows + ")");
        }
    }

    // =========================================================================
    // C. CALLABLE STATEMENT (1 - 5)
    // =========================================================================

    // C1. Call stored procedure to insert a student
    public static void callableInsertStudent(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_insert_student(?, ?, ?, ?)}")) {
            cstmt.setInt(1, 5);
            cstmt.setString(2, "Karthik");
            cstmt.setInt(3, 88);
            cstmt.setString(4, "Coimbatore");
            cstmt.execute();
            System.out.println("Stored Procedure sp_insert_student executed.");
        }
    }

    // C2. Call stored procedure to update student marks
    public static void callableUpdateMark(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_update_mark(?, ?)}")) {
            cstmt.setInt(1, 2);
            cstmt.setInt(2, 92);
            cstmt.executeUpdate();
            System.out.println("Stored Procedure sp_update_mark executed (ID 2 -> 92).");
        }
    }

    // C3. Call stored procedure to delete a student
    public static void callableDeleteStudent(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_delete_student(?)}")) {
            cstmt.setInt(1, 5);
            cstmt.executeUpdate();
            System.out.println("Stored Procedure sp_delete_student executed (ID 5).");
        }
    }

    // C4. Call stored procedure to display student details using IN parameter
    public static void callableDisplayWithIn(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_display_student(?)}")) {
            cstmt.setInt(1, 1);
            try (ResultSet rs = cstmt.executeQuery()) {
                if (rs.next()) {
                    System.out.println("Student [IN=1]: " + rs.getInt("id") + " | " +
                        rs.getString("name") + " | " + rs.getInt("mark") + " | " + rs.getString("city"));
                }
            }
        }
    }

    // C5. Call stored procedure to return student marks using OUT parameter
    public static void callableGetMarkOut(Connection conn) throws SQLException {
        try (CallableStatement cstmt = conn.prepareCall("{call sp_get_student_mark(?, ?)}")) {
            cstmt.setInt(1, 1);
            cstmt.registerOutParameter(2, Types.INTEGER);
            cstmt.execute();
            int mark = cstmt.getInt(2);
            System.out.println("Returned Mark via OUT parameter (ID 1): " + mark);
        }
    }

    // =========================================================================
    // D. SIMPLE TRANSACTION ASSIGNMENTS (1 - 5)
    // =========================================================================

    // D1. Insert two student records using commit
    public static void transactionCommitTwoRecords(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, 6); pstmt.setString(2, "Meena"); pstmt.setInt(3, 86); pstmt.setString(4, "Salem");
            pstmt.executeUpdate();

            pstmt.setInt(1, 7); pstmt.setString(2, "Vikram"); pstmt.setInt(3, 79); pstmt.setString(4, "Trichy");
            pstmt.executeUpdate();

            conn.commit();
            System.out.println("Transaction committed: 2 student records saved.");
        } catch (SQLException e) {
            conn.rollback();
            throw e;
        } finally {
            conn.setAutoCommit(true);
        }
    }

    // D2. Insert a record and rollback the transaction
    public static void transactionInsertAndRollback(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, 8); pstmt.setString(2, "TempUser"); pstmt.setInt(3, 50); pstmt.setString(4, "Erode");
            pstmt.executeUpdate();

            conn.rollback();
            System.out.println("Transaction rolled back: ID 8 insert discarded.");
        } finally {
            conn.setAutoCommit(true);
        }
    }

    // D3. Insert three records and rollback to a savepoint
    public static void transactionSavepointRollback(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, 9); pstmt.setString(2, "Priya"); pstmt.setInt(3, 93); pstmt.setString(4, "Chennai");
            pstmt.executeUpdate();

            Savepoint sp1 = conn.setSavepoint("AfterFirstInsert");

            pstmt.setInt(1, 10); pstmt.setString(2, "Rahul"); pstmt.setInt(3, 68); pstmt.setString(4, "Vellore");
            pstmt.executeUpdate();

            pstmt.setInt(1, 11); pstmt.setString(2, "Sneha"); pstmt.setInt(3, 74); pstmt.setString(4, "Madurai");
            pstmt.executeUpdate();

            conn.rollback(sp1);
            conn.commit();
            System.out.println("Rolled back to Savepoint 'AfterFirstInsert' & committed (ID 9 kept; 10, 11 reverted).");
        } finally {
            conn.setAutoCommit(true);
        }
    }

    // D4. Insert five records using batch processing
    public static void transactionBatchInsertFive(Connection conn) throws SQLException {
        conn.setAutoCommit(false);
        String sql = "INSERT INTO student (id, name, mark, city) VALUES (?, ?, ?, ?)";
        Object[][] batchData = {
            {12, "Kiran", 82, "Chennai"},
            {13, "Nisha", 90, "Coimbatore"},
            {14, "Surya", 96, "Tenkasi"},
            {15, "Bala", 77, "Salem"},
            {16, "Anitha", 85, "Madurai"}
        };
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            for (Object[] row : batchData) {
                pstmt.setInt(1, (int) row[0]);
                pstmt.setString(2, (String) row[1]);
                pstmt.setInt(3, (int) row[2]);
                pstmt.setString(4, (String) row[3]);
                pstmt.addBatch();
            }
            int[] counts = pstmt.executeBatch();
            conn.commit();
            System.out.println("Batch processed & committed " + counts.length + " student records.");
        } catch (SQLException e) {
            conn.rollback();
            throw e;
        } finally {
            conn.setAutoCommit(true);
        }
    }

    // D5. Display the total number of students
    public static void transactionDisplayTotalCount(Connection conn) throws SQLException {
        String sql = "SELECT COUNT(*) AS total FROM student";
        try (Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {
            if (rs.next()) {
                System.out.println("Total Number of Students: " + rs.getInt("total"));
            }
        }
    }

    public static void main(String[] args) {
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);
             Scanner sc = new Scanner(System.in)) {

            // Section A: Statement
            statementInsert(conn);
            statementDisplayAll(conn);
            statementUpdateArunMark(conn);
            statementDeleteById3(conn);
            statementDisplayAbove80(conn);

            // Section B: PreparedStatement
            preparedInsert(conn, sc);
            preparedUpdateMark(conn, sc);
            preparedDisplayById(conn, sc);
            preparedDisplayByCity(conn, sc);
            preparedDeleteById(conn, sc);

            // Section C: CallableStatement
            callableInsertStudent(conn);
            callableUpdateMark(conn);
            callableDeleteStudent(conn);
            callableDisplayWithIn(conn);
            callableGetMarkOut(conn);

            // Section D: Simple Transaction Assignments
            transactionCommitTwoRecords(conn);
            transactionInsertAndRollback(conn);
            transactionSavepointRollback(conn);
            transactionBatchInsertFive(conn);
            transactionDisplayTotalCount(conn);

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
