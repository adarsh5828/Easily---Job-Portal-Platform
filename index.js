import express from "express";
import dotenv from "dotenv";
import path from "path";
import { UserController } from "./src/controllers/user.controller.js";
import { JobController } from "./src/controllers/jobs.controller.js";
import { JobModel } from "./src/models/job.model.js";
import { ApplicantController } from "./src/controllers/applicant.controller.js";
import expressEjsLayouts from "express-ejs-layouts";
import session from "express-session";
import { auth } from "./src/middleware/auth.middleware.js";
import methodOverride from 'method-override';
import { upload } from "./src/middleware/file-upload.middleware.js";
import cookieParser from "cookie-parser";
import { setLastVisit } from "./src/middleware/cookies.middleware.js";
import { applicantValidation } from "./src/middleware/applicantValidation.middleware.js";
import { recruiterValidation } from "./src/middleware/recruiterValidation.middleware.js";
import { jobValidation } from "./src/middleware/jobValidation.middleware.js";

// Load environment variables
dotenv.config();

const app= express();
app.set("view engine", "ejs")
app.use(express.static("public"))
app.use(expressEjsLayouts)
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET || 'development-secret-change-in-production',
    resave:false,
    saveUninitialized:true,
    cookie:{secure:false}
}))
app.use((req, res, next)=>{
    res.locals.userEmail = req.session.userEmail;
    res.locals.name  = req.session.userName;
    next();
})
app.set("views", path.join(path.resolve(), "src", "views"))
app.use(express.urlencoded({extended: true}))
app.use(methodOverride('_method'));






//creating instance of user Controller
const userController = new UserController();
//creating instance of Job Controller
const jobController = new JobController();
//creating instance of Applicants Controller
const applicantsController = new ApplicantController();

app.get('/', userController.getLandingPage)

//register/login routes

app.post('/register',recruiterValidation, userController.postRegister);
app.get('/login', userController.getLogin)
app.post('/login', userController.postLogin);
app.get('/logout', userController.logout)

//job routes
app.get('/jobs', setLastVisit, jobController.getAllJobs)
app.get('/jobs/:id', jobController.getJobDetails)
app.get('/postjob' ,auth, jobController.getNewJob)
app.post('/jobs' , jobValidation, jobController.postJob)
app.get('/jobs/:id/update', jobController.getUpdatedJob)
app.put('/jobs/:id', jobValidation, jobController.postUpdatedJob)
app.post('/jobs/:id' , jobController.deleteJob)

//aplicants routes
app.get('/job/:id/applicants',auth, applicantsController.getApplicants)
app.post('/job/:id/applicants',upload.single('resumePath'), applicantValidation,applicantsController.postNewApplicant);

//error page

app.get('/404', userController.render404)

app.listen(process.env.PORT || 3400, ()=>{
    console.log(`Server is listening on port ${process.env.PORT || 3400}`);
})