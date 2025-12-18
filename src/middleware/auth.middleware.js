export const  auth = (req, res , next)=>{
    if(req.session.userEmail){
        next()
    }else{
        res.render('404' , {errorMessage:"Sorry you cannot access the until you are registered , thanks!"})
    }
}