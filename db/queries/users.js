import bcrypt from 'bcrypt';
import db from '../client.js';

export async function createUser(username, password){
    const text = `
    INSERT INTO users(username, password)
    VALUES($1,$2)
    RETURNING *`;
    console.log(password)

    const hashedPassword = await bcrypt.hash(password , 10);
    const { rows:[user] } = await db.query(text, [username, hashedPassword]);
    console.log(user)
    return user;
}

export async function getUserByUsernameAndPassword(username,password){
    const text = `
    SELECT * FROM users
    WHERE username = $1`;

    const { rows:[user] } = await db.query(text, [username]);
    if(!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;
    return user;
}

export async function getUserById(id){
    const text = `
    SELECT * FROM users
    WHERE id = $1`;

    const { rows:[user] } = await db.query(text, [id]);
    return user;

}