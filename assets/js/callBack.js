const cl = console.log;

function snackBar(msg,icon){
    Swal.fire({
        title : msg,
        icon : ivon,
        timer : 3000
    })
}

//API call :: Async Js :: Non-Blocking Nature

function hrCall (){
    setTimeout(() => {
        let success = Math.random() >= .5;
        if (success) {
            cl(`Candidate is shortlisted for 1st round.`)
            firstround(); //Non-Blocking
        }else{
            //API Call is fail
            cl(`Looking for a candidate`)
        }
    },1000);
}


//API Call :: Async JS :: Non-Blocking Naature

function firstround(){
    setTimeout(() => {
        let success = Math.random() >= .5;
        if (success) {
            cl(`Candidate is shortlisted for 2nd round.`)
            secoundRound(); //Non-Blocking
        }else{
            cl(`Candidate is verry poor in basics`)
        }
    },900);
}


//API Call :: Async JS :: Non-Blocking Naature

function secoundRound(){
    setTimeout(() => {
        let success = Math.random() >= .5;
        if (success) {
            cl(`Candidate is shortlisted for 3rd round.`)
            thirdRound(); //Non-Blocking
        }else{
            cl(`Candidate is not able to write the code`)
        }
    },800);
}



//API Call :: Async JS :: Non-Blocking Naature

function thirdRound(){
    setTimeout(() => {
        let success = Math.random() >= .5;
        if (success) {
            snackBar(`Got a job` , 'success')
        }else{
            //API Call is fail
            cl(`Candidate is not able to explin his / her project`)
        }
    },700);
}

hrCall(); //Non-Blocking



