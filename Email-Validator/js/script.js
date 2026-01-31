console.log("This is Email Validator Script");

let result = {
    "tag" : "",
    "free" : false,
    "role" : false,
    "user" : "akashaykumar",
    "email" : "akashaykumar@codewithharry.com",
    "score" : 0.7,
    "state" : "undeliverable",
    "domain" : "codewithharry.com",
    "reason" : "invalid_domain",
    "mx_found" : true,
    "catch_call" : null,
    "disposable" : false,
    "smtp_check" : false,
    "did_you_mean" : "",
    "fprmat_valid":true
}

submitBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    console.log("Clicked Submit Button!");

    resultCont.innerHTML = `<img style="width: 50px; height: 50px;" src="img/loading.svg" alt="loading">`;
    let key = "ema_live_umIPKu57dfPkzbZaRX0dvS06VjSbP3uZGUeKvnH4" ;
    let email = document.getElementById('email').value;
    let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
    let res = await fetch(url);
    let result = await res.json();

    let str = `` ;
    for (key of Object.keys(result)){
        if (result[key] !== "" && result[key] !== " "){
            str = str + `<div>${key} : ${result[key]} </div>`;
        }
    }
    console.log(str);
    resultCont.innerHTML = str;
})