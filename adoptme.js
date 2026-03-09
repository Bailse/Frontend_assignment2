function checkcondition () {
    
    console.log(Fname());
    console.log(Lname());
    console.log(TelCheck());
    console.log(AddressCheck());
    console.log(AmountAdopt());
    console.log(isCheck());
}


// check Firstname condition
var Fname = () => {

    let de1 =  document.getElementById("Firstname1").value.trim();

    if(de1 === ""){
        return alert("Please enter your Firstname ");
    }
    else{
        return de1;
    }

}
// check lastname condition

var Lname = () => {

    let de1 =  document.getElementById("Lastname").value.trim();

    if(de1 === ""){
        return alert("Please enter your Lastname ");
    }
    else{
        return de1;
    }

}

// check tel condition

var TelCheck = () => {

    let de1 =  document.getElementById("Tel").value.trim();

    if(de1 === ""){
        return alert("Please enter your Tel ");
    }
    else{
        return de1;
    }

}

// check address condition

var AddressCheck = () => {

    let de1 =  document.getElementById("Address").value.trim();

    if(de1 === ""){
        return alert("Please enter your Address");
    }
    else{
        return de1;
    }

}




// check amount adopt

var AmountAdopt = () => {

    let amount = document.getElementById("adoptnumber").value    

    if(isNaN(amount) || amount.trim() == "") return alert("Please enter number") // is not a number

    if(Number(amount) >= 1  &&  Number(amount) <= 99){
        return amount;
    }
    else{
        return alert("Please enter number range 1-99");
    }


}

var isCheck = () => {
    let checkyet = document.getElementById("Agree").checked;

    if(checkyet){
        return checkyet;
    }
    else{
        return alert("Please accept policy to continue adopting");
    }

}
