import { JobModel } from "../models/job.model.js";

export class JobController{
    getAllJobs(req, res){
        const jobs = JobModel.get();
        return res.render('jobs' , {jobs , message:null})
    }
    getJobDetails(req, res){
        const id = req.params.id;
        const job = JobModel.getDetails(id);
        if (!job) {
            return res.status(404).render('404' , {errorMessage:"Job not Found"})
        }
        res.render('view-job-details', {job:job , errorMessage:null , includemainCSS:false})
    }
    getUpdatedJob(req, res){
        const id = req.params.id;
        const job = JobModel.getDetails(id);
        res.render('update-job-detail', {job:job , errorMessage:null})
    }
    getNewJob(req, res){
        return res.render('post-job-details' , {errorMessage:null});
    }
    postJob(req, res){
        JobModel.add(req.body);
        const jobs = JobModel.get();
        return res.render('jobs', {jobs , message:null});
    }
    postUpdatedJob(req, res){
        const id = req.params.id;
        const jobs = JobModel.update(req.body)
        res.render('jobs' , {jobs:jobs , message:null})
    }
    deleteJob(req, res){
        const id = req.params.id;
        const jobFound = JobModel.getDetails(id);
        if(!jobFound){
            return res.status(404).send('Job Not found')
        }
        JobModel.delete(id);
        res.status(200).json({ message: 'Deleted' });
    }
}