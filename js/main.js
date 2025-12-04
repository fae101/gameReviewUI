var rowBody= document.getElementById("rowBody");
var mainSection= document.getElementById("mainSection");
var popUp= document.getElementById("popUp");
var cards= document.querySelectorAll(".card");
var popUpContent= document.getElementById("popUpContent");

var gameID;
async function getCategory(x){

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${x?x : "MMORPG"}`;
    const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'de6cbae276msh09fc4157461c851p12fe91jsnad57b0e82167',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	    }
    };

    let api= await fetch(url, options);
    let data= await api.json();
    console.log(data);
    displayCategory(data);
}
getCategory();

var btns=document.querySelectorAll(".nav-link"); //read the btns from the html navbar

for(var i=0;i<btns.length;i++){ //looping over the nav-bar links to know which we clicked
    btns[i].addEventListener("click", function(e){
        getCategory(e.target.innerHTML);
        btns.forEach( function(element){
            element.classList.remove('active');
        })
    })
}

btns.forEach(function(element){
element.addEventListener("click", function(e){
    getCategory(e.target.innerHTML);
        element.classList.add('active');
})
})

function displayCategory(arr){
    let storage="";
    for (let i = 0; i < arr.length; i++) {
        storage+=`<div class="col-md-3">
                    <div class="card">
                        <img src="${arr[i].thumbnail}" alt="game thumbnail">
                        <div class="cardHeader d-flex justify-content-between">
                            <h5>${arr[i].title}</h5>
                            <h5><span class="badge badge-class">Free</span></h5>  
                        </div>
                        <p class="text-center">${arr[i].short_description}</p>
                        <div class="card-footer py-0 d-flex justify-content-between">
                            <p><span class="badge text-white">${arr[i].genre}</span></p>
                            <p><span class="badge text-white">PC (Windows)</span></p>
                        </div>
                    </div> 
                </div>`
    }
    rowBody.innerHTML=storage;
}

async function getDetails(id){

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?${id}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'de6cbae276msh09fc4157461c851p12fe91jsnad57b0e82167',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

	let api = await fetch(url, options);
	let data = await api.json();
	console.log(data);
    displayDetails(data);
}


function displayDetails(element){
    storage="";
    storage+=`
            <img src="${element.thumbnail}" alt="game thumbnail">
            <div class="pop-up-text">
                <h1>Title: ${element.title}</h1>
                <h5>Category: <span class="badge badge-class">${element.genre}</span></h5>
                <h5>Platform: <span class="badge badge-class">${element.platform}</span></h5>
                <h5>Status: <span class="badge badge-class">${element.status}</span></h5>
                <p>${element.description}</p>
                <button>Show Game</button>`
            ;
        popUpContent.innerHTML=storage

}
function clickDetails(){
    cards.addEventListener("click", function(){
        mainSection.classList.add("d-none");
        popUp.classList.remove("d-none");
        displayDetails();
    })
}
clickDetails()
