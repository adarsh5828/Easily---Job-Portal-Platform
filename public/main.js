


document.addEventListener('DOMContentLoaded', ()=>{
    //register form
    const recruiterRegisterBtn = document.getElementById('recruiter-registeration');
    const registerForm = document.getElementById('register-form-modal')
    if (recruiterRegisterBtn && registerForm) {
        recruiterRegisterBtn.addEventListener('click', (event) => {
            event.preventDefault();
            registerForm.style.display = (registerForm.style.display === 'block') ? 'none' : 'block';
        });
    }

    //apply for a job
    const apply = document.getElementById('applyBtn')
    const applyForm = document.getElementById('apply-form');
    if (apply && applyForm) {
        apply.addEventListener('click', (event) => {
            event.preventDefault();
            applyForm.style.display = (applyForm.style.display === 'block') ? 'none' : 'block';
        });
    }
    //close btn functionality
    const closeBtn = document.getElementById('close-btn');
    if(closeBtn){
        closeBtn.addEventListener('click', ()=>{
            registerForm.style.display = (registerForm.style.display === 'block') ? 'none' : 'block';   
    })
    }
    const closeABtn = document.getElementById('close-apply-btn');
    if(closeABtn){
        closeABtn.addEventListener('click', ()=>{
            applyForm.style.display = (applyForm.style.display === 'block') ? 'none' : 'block';   
    })
    }
})

//delete a job
function deleteJob(id){
    const result = confirm("Are you sure you want to delete");
    if(result){
        fetch(`/jobs/${id}`, {
            method:"POST",
        })
        .then(res=>{
            if(res.ok){
                window.location.href = '/jobs';
            }
        });
    }
}


