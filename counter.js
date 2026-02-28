let counter= document.getElementById("countervalue");
console.log(counter);
function OnIncrement(){
    let previouscountervalue=counter.textContent;
    let updatedcountervalue=parseInt(previouscountervalue)+1;
    counter.textContent=updatedcountervalue;
    if (updatedcountervalue > 0){
        counter.style.color="green";
    }
    else if(updatedcountervalue < 0){
        counter.style.color= "red";
    }
    else{
        counter.style.color= "black";
    }

}
function OnDecrement(){
    let previouscountervalue=counter.textContent;
    let updatedcountervalue=parseInt(previouscountervalue)-1;
    counter.textContent=updatedcountervalue;
    if (updatedcountervalue > 0){
        counter.style.color="green";
    }
    else if(updatedcountervalue < 0){
        counter.style.color= "red";
    }
    else{
        counter.style.color= "black";
    }

}
function OnReset(){
    updatedcountervalue=0;
    counter.textContent=updatedcountervalue;

}
