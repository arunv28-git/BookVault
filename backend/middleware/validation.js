const validatebook = (req,res,next)=>{
    const {title,author,price,published_year} = req.body;
    if(!title){
                return res.status(400).json({
                    message:"Title is missing"
                })
            }
            if(!author){
                return res.status(400).json({
                    message:"author is missing"
                })
            }
            if(price<0){
                return res.status(400).json({
                    message:"Enter a valid price"
                })
            }
    next()
}

module.exports=validatebook;