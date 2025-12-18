import { body, validationResult } from "express-validator"
import { jobs } from "../models/job.model.js";
import { JobModel } from "../models/job.model.js";

export const applicantValidation = async(req, res, next)=>{
    const rules = [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Enter a Valid Email'),
        body('contact').isFloat({gt:0 , min:10}).withMessage('Enter a Valid Number'),
    ]

    await Promise.all(rules.map(rule=> rule.run(req)));

    const ValidationError = validationResult(req);

    if(!ValidationError.isEmpty()){
        const id = req.params.id;
        const job = JobModel.getDetails(id);
        return res.render('view-job-details' , {job:job , errorMessage:ValidationError.array()[0].msg});
    }

    next();
}

