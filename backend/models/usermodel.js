const db = require("../config/db");

const register=(name,email,password,callback)=>{
    const sql = `INSERT INTO users(name,email,password)
                VALUES (?,?,?)`;
    db.query(sql,[name,email,password],callback);
}

const findbyemail=(email,callback)=>{
    const sql = `SELECT * FROM users
                WHERE email=?`
    db.query(sql,[email],callback)
}
module.exports={
    register,findbyemail
}