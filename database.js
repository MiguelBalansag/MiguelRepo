// database.js
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('flashgenius.db');

export async function initDB() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      profile_uri TEXT
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_id INTEGER,
      receiver_id INTEGER,
      message TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      image_uri TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('✅ DB initialized');
}

/* Helper wrappers */

export async function createUser(username, password) {
  return await db.runAsync(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, password]
  );
}

export async function getUserByCredentials(username, password) {
  return await db.getFirstAsync(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password]
  );
}

export async function getUserById(id) {
  return await db.getFirstAsync('SELECT * FROM users WHERE id = ?', [id]);
}

export async function getAllOtherUsers(userId) {
  return await db.getAllAsync('SELECT * FROM users WHERE id != ?', [userId]);
}

export async function updateProfileUri(userId, uri) {
  return await db.runAsync('UPDATE users SET profile_uri = ? WHERE id = ?', [uri, userId]);
}

/* Posts */
export async function insertPost(userId, imageUri) {
  return await db.runAsync('INSERT INTO posts (user_id, image_uri) VALUES (?, ?)', [userId, imageUri]);
}

export async function getPostsByUser(userId) {
  return await db.getAllAsync('SELECT * FROM posts WHERE user_id = ? ORDER BY id DESC', [userId]);
}

/* Messages */
export async function insertMessage(senderId, receiverId, message) {
  return await db.runAsync(
    'INSERT INTO messages (sender_id, receiver_id, message) VALUES (?, ?, ?)',
    [senderId, receiverId, message]
  );
}

export async function getMessagesBetween(user1Id, user2Id) {
  return await db.getAllAsync(
    `SELECT * FROM messages WHERE
       (sender_id = ? AND receiver_id = ?) OR
       (sender_id = ? AND receiver_id = ?)
       ORDER BY timestamp ASC`,
    [user1Id, user2Id, user2Id, user1Id]
  );
}

export default db;
