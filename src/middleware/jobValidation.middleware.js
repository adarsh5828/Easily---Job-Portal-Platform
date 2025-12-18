import { body , validationResult } from "express-validator";


export const jobValidation = async(req, res, next)=>{
    const rules = [
        body('jobcategory').notEmpty().withMessage('Please Select Category'),
        body('jobdesignation').notEmpty().withMessage('Please Select Designation'),
        body('joblocation').notEmpty().withMessage("Location must be specified"),
        body('companyname').notEmpty().withMessage('Company Name is required'),
        body('salary').notEmpty().withMessage('Salary mus not be zero'),
        body('numberofopenings').isFloat({gt:0}).withMessage('Number of openings must not be zero'),
        body('skillsrequired').notEmpty().withMessage('Please Select skills required for this job'),
        body('jobposted').isDate().withMessage('Apply by date must be a valid date'),
    ]

    await Promise.all(rules.map(rule=> rule.run(req)));
    
    const ValidationError = validationResult(req);
    console.log(ValidationError)
    if(!ValidationError.isEmpty()){
        return res.render('post-job-details' , {errorMessage:ValidationError.array()[0].msg});
    }

    next();
}