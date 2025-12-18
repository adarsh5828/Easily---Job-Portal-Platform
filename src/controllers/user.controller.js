import { name } from "ejs";
import { JobModel } from "../models/job.model.js";
import { UserModel } from "../models/user.model.js"

export class UserController{
    getLandingPage(req, res){
        return res.render("landing" , {errorMessage:null })
    }

    postRegister(req ,res){
        console.log(req.body)
        UserModel.post(req.body);
        return res.render('login', {errorMessage:null})
        // res.redirect('/login')
    }

    getLogin(req, res){
        return res.render('login', {errorMessage:null})
    }
    
    postLogin(req, res){
        const {email , password} = req.body
        const validUser = UserModel.isValid(email , password);
        if(!validUser){
            return res.render('login' , {errorMessage:"Invalid Credentials"});
        }
        req.session.userEmail = email;
        req.session.userName = validUser.name;
        res.redirect('/jobs');
    }
    logout(req, res){
        req.session.destroy(err=>{
            if(err){
                console.log(err)
            }else{
                res.redirect('/login')
            }
        })
        
        res.clearCookie('lastVisit')
    }

    render404(req, res){
        res.render('404')
    }
    
}