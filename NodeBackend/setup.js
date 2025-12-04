const mysql = require("mysql2/promise");
const fs = require("fs");
require("dotenv").config();

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
  );
  await connection.query(`USE \`${process.env.DB_NAME}\``);

  // Create table (same as before, JSON fields for nested objects)
  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstName VARCHAR(100),
      lastName VARCHAR(100),
      maidenName VARCHAR(100),
      age INT,
      gender VARCHAR(20),
      email VARCHAR(150),
      phone VARCHAR(50),
      username VARCHAR(50),
      password VARCHAR(100),
      birthDate DATE,
      image VARCHAR(255),
      bloodGroup VARCHAR(10),
      height FLOAT,
      weight FLOAT,
      eyeColor VARCHAR(50),
      hair JSON,
      ip VARCHAR(50),
      address JSON,
      macAddress VARCHAR(50),
      university VARCHAR(150),
      bank JSON,
      company JSON,
      ein VARCHAR(50),
      ssn VARCHAR(50),
      userAgent TEXT,
      crypto JSON,
      role VARCHAR(50)
    )
  `);

  // Load JSON file
  const data = JSON.parse(fs.readFileSync("mock-data/users.json", "utf-8"));

  // Insert only if table is empty
  const [rows] = await connection.query("SELECT COUNT(*) as count FROM users");
  if (rows[0].count === 0) {
    for (const user of data) {
      await connection.query(
        `INSERT INTO users 
        (firstName,lastName,maidenName,age,gender,email,phone,username,password,birthDate,image,bloodGroup,height,weight,eyeColor,hair,ip,address,macAddress,university,bank,company,ein,ssn,userAgent,crypto,role)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
          user.firstName,
          user.lastName,
          user.maidenName,
          user.age,
          user.gender,
          user.email,
          user.phone,
          user.username,
          user.password,
          user.birthDate,
          user.image,
          user.bloodGroup,
          user.height,
          user.weight,
          user.eyeColor,
          JSON.stringify(user.hair),
          user.ip,
          JSON.stringify(user.address),
          user.macAddress,
          user.university,
          JSON.stringify(user.bank),
          JSON.stringify(user.company),
          user.ein,
          user.ssn,
          user.userAgent,
          JSON.stringify(user.crypto),
          user.role, // ← no extra placeholder here
        ]
      );
    }
    console.log("✔ Mock users inserted from JSON file");
  } else {
    console.log("✔ Users table already has data");
  }

  connection.end();
}

setupDatabase().catch((err) => console.error(err));
