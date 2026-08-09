const Book = require("../models/bookModel");

const getAllBooks = (req, res) => {
    Book.getAllBooks((err, books) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to fetch books"
            });
        }

        res.json(books);
    });
};

const addbook=(req,res)=>{
    const{title,author,price,published_year}=req.body;
    
    Book.addbook(title,author,price,published_year,(err,result)=>
        {
        if(err){
            res.status(500).json({
                message:"could not add to database"
            })
        }
        
        res.status(201).json({
            message:"Added Successfully"
        })
    }
)
}

const getbook=(req,res)=>{
    const id = req.params.id;
    Book.getbook(id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Couldnt access database"
            })
        }
        if(result.length === 0){
            return res.status(404).json({
                message:"Book not found"
            });
        }

        res.json(result[0]);
    }
)
}

const updatebook = (req,res)=>{
    const{title,author,price,published_year}=req.body;
    const id = req.params.id;
    Book.updateBook(title,author,price,published_year,id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"database connection failed"
            })
        }
        if(result.affectedRows==0){
            return res.status(404).json({
                message:"NOT FOUND;"
            })
        }
        res.json({
            message:"Updataed successfully"
        });
    })
}

const deleteBook = (req,res)=>{
    const id = req.params.id;
    Book.deleteBook(id,(err,result)=>{
        if(err){
           return res.status(500).json({
                message:"Unable to access Database"
            })
        }
        if(result.affectedRows==0){
            return res.status(404).json({
                message:"Resouce not found"
            })
        }
        res.status(200).json({
    message: "Book deleted successfully"
});
    })
}

module.exports = {
    getAllBooks,addbook,getbook,updatebook,deleteBook
};