const cl = console.log;

function snackBar(msg,icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

//API call :: Async Js :: Non-Blocking Nature

function hrCall (){
    const promise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;
            if (success) {
                let data=`Candidate is shortlisted for 1st round.`
                resolve(data); 
            }else{
                let err=`Looking for a candidate`
                reject(err)
            }
        },1000);
    })
    return promise
}


//API Call :: Async JS :: Non-Blocking Naature

function firstround (){
    const promise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;
            if (success) {
                let data=`Candidate is shortlisted for 2nd round.`
                resolve(data); 
            }else{
                let err=`Candidate is very poor in basics`
                reject(err)
            }
        },900);
    })
    return promise
}




//API Call :: Async JS :: Non-Blocking Naature

function secoundRound (){
    const promise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;
            if (success) {
                let data=`Candidate is shortlisted for 3rd round.`
                resolve(data); 
            }else{
                let err=`candidate is not able to write a code.`
                reject(err)
            }
        },700);
    })
}




//API Call :: Async JS :: Non-Blocking Naature

function thirdRound (){
    const promise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;
            if (success) {
                let data=`Got a job`
                resolve(data); 
            }else{
                let err=`candidate is not able to explain his/her project`
                reject(err)
            }
        },600);
    })
}


hrCall()
    .then (res => {
        cl (res);
        return firstRound()
    })
    .then (res => {
        cl(res)
        return secoundRound()
    })
    .then (res => {
        cl(res)
        return thirdRound()
    })
    .then(res => {
        snacBbar(res , 'success')
    })
    .catch (err =>{
        snackBar (err , 'error')
    })



