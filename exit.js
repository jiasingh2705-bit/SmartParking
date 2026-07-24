// Search User Data

function searchUser(){

let enteredId = document.getElementById("userId").value;


// Get data from registration

let uid = localStorage.getItem("uid");


if(enteredId === uid){


document.getElementById("details").style.display="block";


// Show Details

document.getElementById("dUserId").innerHTML =
localStorage.getItem("uid");


document.getElementById("dVehicle").innerHTML =
localStorage.getItem("vehicle");


document.getElementById("dType").innerHTML =
localStorage.getItem("vehType");


document.getElementById("dSlot").innerHTML =
localStorage.getItem("slot");



// Entry Time

let entry = new Date(
localStorage.getItem("entryTime")
);

document.getElementById("dEntry").innerHTML =
entry.toLocaleString();



// Exit Time

let exit = new Date();

document.getElementById("dExit").innerHTML =
exit.toLocaleString();



// Duration Calculation

let diff = exit - entry;


let hours = Math.floor(
diff/(1000*60*60)
);


let minutes = Math.floor(
(diff/(1000*60))%60
);



document.getElementById("dDuration").innerHTML =
hours+" Hours "+minutes+" Minutes";


document.getElementById("dStatus").innerHTML =
"🟢 Active";



}

else{


alert("❌ User ID not found");


}

}





// Confirm Exit

function confirmExit(){

let slot = localStorage.getItem("slot");

let occupiedSlots =
JSON.parse(localStorage.getItem("occupiedSlots")) || [];


occupiedSlots = occupiedSlots.filter(
x => x != slot
);


localStorage.setItem(
"occupiedSlots",
JSON.stringify(occupiedSlots)
);


document.getElementById("dStatus").innerHTML =
"✅ Completed";


alert(
"✅ Exit Successful\n\nSlot "+slot+" Released"
);


window.location.href="index.html";

}



// Back Button

function goBack(){

window.location.href="index.html";

}