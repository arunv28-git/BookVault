const db = require("../config/db");

const getAllBooks = (callback) => {
    const sql = "SELECT * FROM books";

    db.query(sql, callback);
};
const addbook= (title,author,price,published_year,callback)=>{
    const sql = `INSERT INTO books(title,author,price,published_year)
                VALUES (?,?,?,?)`;
    db.query(
    sql,
    [title, author, price, published_year],
    callback
);
}

const getbook=(id,callback)=>{
    const sql = `SELECT * FROM books
                WHERE id=?`
    db.query(sql,[id],callback);
}

const updateBook=(title,author,price,published_year,id,callback)=>{
    const sql=`UPDATE books
                SET
                title=?,
                author=?,
                price=?,
                published_year=?
                WHERE id=?;`
    db.query(sql,[title,author,price,published_year,id],callback)
}

const deleteBook = (id,callback)=>{
    const sql = `DELETE FROM books
                WHERE id=?`
    db.query(sql,[id],callback)
}
module.exports = {
    getAllBooks,addbook,getbook,updateBook,deleteBook
};