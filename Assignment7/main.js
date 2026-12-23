
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    connectionLimit: 10,
    waitForConnections: true
});

async function getAllUsers() {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
}

async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?", [userId]
    );
    return rows[0] || null;
}

async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?", [email]
    );
    return rows[0] || null;
}

async function createUser(name, email, password, phone, designation, role) {
    const sql = `INSERT INTO users
    (name, email, password, phone, designation, role)
    VALUES (?, ?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        name, email, password, phone, designation, role
    ]);

    return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
    const sql = `UPDATE users
    SET name = ?, phone = ?, designation = ?
    WHERE user_id = ?`;

    const [result] = await db.execute(sql, [
        name, phone, designation, userId
    ]);

    return result.affectedRows;
}

async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status = ? WHERE user_id = ?",
        [status, userId]
    );
    return result.affectedRows;
}

async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE user_id = ?", [userId]
    );
    return result.affectedRows;
}

async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?", [courseId]
    );
    return rows[0] || null;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const sql = `INSERT INTO courses
    (course_name, description, start_date, end_date, total_planned_hours)
    VALUES (?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        courseName, description, startDate, endDate, totalPlannedHours
    ]);

    return result.insertId;
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const sql = `UPDATE courses
    SET course_name = ?, description = ?, start_date = ?,
    end_date = ?, total_planned_hours = ?
    WHERE course_id = ?`;

    const [result] = await db.execute(sql, [
        courseName, description, startDate, endDate,
        totalPlannedHours, courseId
    ]);

    return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );
    return result.affectedRows;
}

async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?", [courseId]
    );
    return result.affectedRows;
}

async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?", [status]
    );
    return rows;
}

async function getAllModules() {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
}

async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE module_id = ?", [moduleId]
    );
    return rows[0] || null;
}

async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id = ?", [courseId]
    );
    return rows;
}

async function createModule(courseId, moduleName, description, plannedHours) {
    const sql = `INSERT INTO modules
    (course_id, module_name, description, planned_hours)
    VALUES (?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        courseId, moduleName, description, plannedHours
    ]);

    return result.insertId;
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    const sql = `UPDATE modules
    SET module_name = ?, description = ?, planned_hours = ?
    WHERE module_id = ?`;

    const [result] = await db.execute(sql, [
        moduleName, description, plannedHours, moduleId
    ]);

    return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status = ? WHERE module_id = ?",
        [status, moduleId]
    );
    return result.affectedRows;
}

async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE module_id = ?", [moduleId]
    );
    return result.affectedRows;
}

async function main() {
    try {
        console.log(await getAllUsers());
        console.log(await getUserById(3));
        console.log(await getUserByEmail("rohit@gmail.com"));

        console.log(await getAllCourses());
        console.log(await getCourseById(1));
        console.log(await getCoursesByStatus("active"));

        console.log(await getAllModules());
        console.log(await getModuleById(1));
        console.log(await getModulesByCourse(1));

    } catch (err) {
        console.log("ERROR:", err);
    } finally {
        await db.end();
    }
}

main();
