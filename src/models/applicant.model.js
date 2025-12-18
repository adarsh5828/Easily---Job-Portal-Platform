import { jobs } from "./job.model.js";

export default class ApplicantModel{
    constructor(applicantid, name, email, contact, resumePath){
        this.applicantid = applicantid;
        this.name = name;
        this.email = email;
        this.contact = contact;
        this.resumePath= resumePath;
    }
    static get(id){
        const index = jobs.findIndex(j=>j.id == id);
        return jobs[index];
    }
    static addApplicant(id , name , email,contact ,resume){
        const index = jobs.findIndex(j=>j.id == id);
        const newApplicant = new ApplicantModel(
            jobs[index].applicants.length+1,
            name,
            email,
            contact,
            resume,
        )
        console.log(`before Adding to ${index} in ${jobs[index].companyname}`, jobs[index]);
        jobs[index].applicants.push(newApplicant);
        console.log(`After Adding to ${index} in  ${jobs[index].companyname}`, jobs[index]);
    }
}