import { body , validationResult } from "express-validator";

export const recruiterValidation = async(req, res, next)=>{
    const rules = [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Enter a Valid Email'),
        body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    ]

    await Promise.all(rules.map(rule=> rule.run(req)));
    
    const ValidationError = validationResult(req);
    console.log(ValidationError)
    if(!ValidationError.isEmpty()){
        return res.render('landing' , {errorMessage:ValidationError.array()[0].msg});
    }

    next();
}