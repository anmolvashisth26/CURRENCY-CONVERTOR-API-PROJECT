const BASE_URL= "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_TfiF5b4xampgyl2pBObu19ltzehslP3jW73IksMh"
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");



for (let select of dropdowns){
    for( let currCode in countryList){
       let newOption = document.createElement("option");
       newOption.innerText = currCode;
       newOption.value = currCode; 

       if(select.name === "from" && currCode === "USD"){
        newOption.selected = "selected";
       }
       else if (select.name === "To" && currCode =="INR"){
        newOption.selected = "selected";
       }
       select.append(newOption);

    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag = (element) =>{
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click",async (evt) =>{
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if(amtval === "" || amtval < 1){
        amtval = 1;
        amount.value = "1";
    }

let finalURL = `${BASE_URL}&currencies=${tocurr.value}`;

   let response = await fetch(finalURL);
   let data = await response.json();
   let rate = data.data[tocurr.value];
   let finalAmount = amtval * rate;
   msg.innerText =  `${amtval} ${fromCurr.value} = ${finalAmount} ${tocurr.value}`;
});