import ApplicantModel from "../models/applicant.model.js";
import { JobModel } from "../models/job.model.js";
import nodemailer from "nodemailer";


export  class ApplicantController{
    getApplicants(req, res){
        const id = req.params.id;
        const applicants = ApplicantModel.get(id);
        const jobs = JobModel.get();
        return res.render('applicants' , {jobs:jobs, applicants:applicants.applicants})
    }
    postNewApplicant(req , res){
        console.log("Before Adding", req.body);
        const {name , email,contact} = req.body;
        const id = req.params.id;
        const resume = "resume/" + req.file.filename;
        ApplicantModel.addApplicant(id , name , email,contact ,resume);
        //sending email to the applicant
        const getJob = ApplicantModel.get(id);
        const applicantEmail = getJob.applicants.at(-1)?.email
        console.log("email of applicant", applicantEmail)
        const transporter = nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:"backendsender01@gmail.com",
                pass:"odlt dnds hzmu anys",
            }
        });
    
        const mailOptions = {
            from:"backendsender01@gmail.com",
            to:`${applicantEmail}`,
            subject:"Successfully Applied",
            text:"Thanks for applying at this job"
        }
    
        try{
            const result = transporter.sendMail(mailOptions);
            console.log("Email sent Successfully")
        }catch(er){
            console.log(er)
        }
        return res.redirect('/jobs')
    }
}