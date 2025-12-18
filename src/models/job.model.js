

export class JobModel{
    constructor(id, jobcategory, jobdesignation, joblocation, companyname, salary, applyby, skillsrequired,
        numberofopenings, jobposted, applicants){
            this.id = id;
            this.jobcategory = jobcategory;
            this.jobdesignation = jobdesignation;
            this.joblocation = joblocation;
            this.companyname = companyname;
            this.salary = salary;
            this.applyby = applyby;
            this.skillsrequired = skillsrequired;
            this.numberofopenings = numberofopenings;
            this.jobposted = jobposted;
            this.applicants = applicants; 
        }

        static get(){
            return jobs;
        }
        static getDetails(id){
            const index = jobs.findIndex(j=> j.id == Number(id));
            return jobs[index];
        }

        static add(jobObj){
            const newJob = new JobModel(
                jobs.length+1,
                jobObj.jobcategory,
                jobObj.jobdesignation,
                jobObj.joblocation,
                jobObj.companyname,
                jobObj.salary,
                jobObj.applyby,
                jobObj.skillsrequired,
                jobObj.numberofopenings,
                jobObj.jobposted
            )
            jobs.push(newJob);
        }
        static update(jobObj){
            const index = jobs.findIndex(j=>j.id == jobObj.id);
            jobs[index] = jobObj;
            return jobs;
        }
        static delete(id){
            const index = jobs.findIndex(j=>j.id == Number(id));
            jobs.splice(index,1);
            return jobs
        }
}
export var jobs = [
    {
        id:1,
        jobcategory: "Tech",
        jobdesignation:"SDE",
        joblocation: "Gurgaon HR PAN IND",
        companyname: "Coding Ninjas",
        salary: "14-20",
        applyby: 30,
        skillsrequired:['React' , 'NodeJS', 'DSA'],
        numberofopenings:3,
        jobposted: new Date().toLocaleString(),
        applicants:[
            {
                applicantid:1,
                name:"vivek",
                email:"vivek@gmail.com",
                contact: 7656432314,
                resumePath:"resume/1744300514612-Scanned pdf.pdf"
            }
        ]
    },
    {
        id:2,
        jobcategory: "Non Tech",
        jobdesignation:"HR",
        joblocation: "Pune PAN IND",
        companyname: "JusPay",
        salary: "10-15",
        applyby: 12,
        skillsrequired:['DSA' , 'Soft Skill'],
        numberofopenings:1,
        jobposted: new Date().toLocaleString(),
        applicants: []
        },
    {
        id:3,
        jobcategory: "Tech",
        jobdesignation:"Full Stack Developer",
        joblocation: "Gurgaon HR PAN IND",
        companyname: "Uniglow",
        salary: "20-26",
        applyby: 20,
        skillsrequired:['React' , 'NodeJS', 'DSA', 'MongoDB', 'Express'],
        numberofopenings:3,
        jobposted: new Date().toLocaleString(),
        applicants:[]
    }
]
