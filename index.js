//part3
// const mysql = require('mysql2/promise');

// async function setupDatabase() {
  
//   const connection = await mysql.createConnection({
//     host: 'localhost',
//     user: 'root',      
//     password: '', 
//   });

//   try {
    
//     await connection.query(`CREATE DATABASE IF NOT EXISTS RetailStore;`);
//     await connection.query(`USE RetailStore;`);
//     console.log("Database 'RetailStore' is ready.");

    
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS Suppliers (
//         SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//         SupplierName TEXT NOT NULL,
//         ContactNumber TEXT
//       );
//     `);

    
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS Products (
//         ProductID INT PRIMARY KEY AUTO_INCREMENT,
//         ProductName TEXT NOT NULL,
//         Price DECIMAL(10, 2),
//         StockQuantity INT,
//         SupplierID INT,
//         FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
//       );
//     `);

    
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS Sales (
//         SaleID INT PRIMARY KEY AUTO_INCREMENT,
//         ProductID INT,
//         QuantitySold INT,
//         SaleDate DATE,
//         FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
//       );
//     `);

//     console.log("All tables (Suppliers, Products, Sales) created successfully.");

    
//     const [supplierResult] = await connection.execute(
//       'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
//       ['Musicana Supplies', '0123456789']
//     );
    
//     console.log(`Inserted Supplier with ID: ${supplierResult.insertId}`);

//   } catch (err) {
//     console.error("Database Error:", err);
//   } finally {
//     await connection.end();
//   }
// }

// setupDatabase();




// const mysql = require('mysql2/promise');

// async function runRetailStoreAssignment() {
//     // 1. Initial connection (without database selected to create it first)
//     const connection = await mysql.createConnection({
//         host: 'localhost',
//         user: 'root',      
//         password: '' 
//     });

//     try {
//         console.log("Connected to MySQL.");

//         // --- DATABASE & TABLE CREATION (Task 1) ---
//         await connection.query(`CREATE DATABASE IF NOT EXISTS RetailStore;`);
//         await connection.query(`USE RetailStore;`);

//         await connection.query(`
//             CREATE TABLE IF NOT EXISTS Suppliers (
//                 SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//                 SupplierName TEXT NOT NULL,
//                 ContactNumber TEXT
//             );
//         `);

//         await connection.query(`
//             CREATE TABLE IF NOT EXISTS Products (
//                 ProductID INT PRIMARY KEY AUTO_INCREMENT,
//                 ProductName TEXT NOT NULL,
//                 Price DECIMAL(10, 2),
//                 StockQuantity INT,
//                 SupplierID INT,
//                 FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
//             );
//         `);

//         await connection.query(`
//             CREATE TABLE IF NOT EXISTS Sales (
//                 SaleID INT PRIMARY KEY AUTO_INCREMENT,
//                 ProductID INT,
//                 QuantitySold INT,
//                 SaleDate DATE,
//                 FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
//             );
//         `);
//         console.log("Tables created successfully.");

//         // --- SCHEMA MODIFICATIONS (Tasks 2-5) ---
//         await connection.query(`ALTER TABLE Products ADD COLUMN Category VARCHAR(50);`); // Task 2
//         await connection.query(`ALTER TABLE Products DROP COLUMN Category;`); // Task 3
//         await connection.query(`ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15);`); // Task 4
//         await connection.query(`ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL;`); // Task 5

//         // --- DATA INSERTION (Task 6) ---
//         // 6a. Add Supplier
//         const [sup] = await connection.execute(
//             `INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)`,
//             ['FreshFoods', '01001234567']
//         );
//         const supplierId = sup.insertId;

//         // 6b. Insert Products
//         await connection.execute(
//             `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES 
//             ('Milk', 15.00, 50, ?),
//             ('Bread', 10.00, 30, ?),
//             ('Eggs', 20.00, 40, ?)`,
//             [supplierId, supplierId, supplierId]
//         );

//         // 6c. Add Sale record
//         // First get Milk ID
//         const [rows] = await connection.execute(`SELECT ProductID FROM Products WHERE ProductName = 'Milk'`);
//         const milkId = rows[0].ProductID;
//         await connection.execute(
//             `INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, 2, '2025-05-20')`,
//             [milkId]
//         );
//         console.log("Data inserted successfully.");

//         // --- UPDATES & DELETES (Tasks 7-8) ---
//         await connection.execute(`UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'`); // Task 7
//         await connection.execute(`DELETE FROM Products WHERE ProductName = 'Eggs'`); // Task 8

//         // --- DATA RETRIEVAL (Tasks 9-13) ---
//         console.log("\n--- Assignment Reports ---");

//         // Task 9: Total quantity sold per product
//         const [task9] = await connection.query(`
//             SELECT p.ProductName, IFNULL(SUM(s.QuantitySold), 0) AS TotalSold 
//             FROM Products p 
//             LEFT JOIN Sales s ON p.ProductID = s.ProductID 
//             GROUP BY p.ProductID;
//         `);
//         console.log("Total Quantity Sold:", task9);

//         // Task 10: Highest stock
//         const [task10] = await connection.query(`SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1`);
//         console.log("Highest Stock Product:", task10[0]);

//         // Task 12: Products never sold
//         const [task12] = await connection.query(`
//             SELECT * FROM Products 
//             WHERE ProductID NOT IN (SELECT DISTINCT ProductID FROM Sales)
//         `);
//         console.log("Products Never Sold:", task12);

//         // Task 13: Sales with product names
//         const [task13] = await connection.query(`
//             SELECT s.SaleID, p.ProductName, s.SaleDate 
//             FROM Sales s 
//             JOIN Products p ON s.ProductID = p.ProductID
//         `);
//         console.log("Sales Log:", task13);

//     } catch (error) {
//         console.error("Error executing assignment:", error);
//     } finally {
//         await connection.end();
//         console.log("\nConnection closed.");
//     }
// }

// runRetailStoreAssignment();