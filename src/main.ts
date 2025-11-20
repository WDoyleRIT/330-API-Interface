import { debug } from 'console';
import './reset.css'

const searchBar = document.querySelector('#search-bar') as HTMLInputElement;
const searchButton = document.querySelector('#search-button') as HTMLInputElement;
const resetButton = document.querySelector('#reset-button') as HTMLInputElement;
const pokeName = document.querySelector('#pokeName') as HTMLInputElement;
const pokeID = document.querySelector('#pokeID') as HTMLInputElement;
const frontImage = document.querySelector('#front') as HTMLInputElement;
const backImage = document.querySelector('#back') as HTMLInputElement;
const previousButton = document.querySelector('#previous-button') as HTMLInputElement;
const nextButton = document.querySelector('#next-button') as HTMLInputElement;

let userInput = "";
let currentID = -1;
searchBar.value = "";

// Hides all necessary items
previousButton.style.visibility = 'hidden';
nextButton.style.visibility = 'hidden';
pokeName.style.visibility = 'hidden';
pokeID.style.visibility = 'hidden';

// Function for when the search button is clicked, performs the API call using user input
searchButton?.addEventListener('click', () =>{
userInput = searchBar.value;
if(userInput !== ""){
    const pokeURL = new URL('https://pokeapi.co/api/v2/pokemon/' + userInput.toString().toLocaleLowerCase());
    const request = new Request(pokeURL, {method: `GET`});

    fetch(request)
    .then((response) => {
      if (!response.ok) {
        console.log("Invalid Response");
        pokeName.style.visibility = 'visible';
        pokeName.innerText = "Invalid Response";
        pokeID.style.visibility = 'hidden';
        frontImage.src = "images/missingno.png";
        backImage.src = "images/missingno.png";
        currentID = -1;
        toggleButtons();
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
        console.log("Valid Response");
        const str = data.name;
        const newStr = str[0].toUpperCase() + str.slice(1);
        // Sets the name to that of the current Pokemon
        pokeName.style.visibility = 'visible';
        pokeID.style.visibility = 'visible';
        pokeName.innerText = newStr;
        pokeID.innerText = "ID: " + data.id;
        currentID = data.id;
        toggleButtons();
        frontImage.src = data.sprites.front_default;
        backImage.src = data.sprites.back_default;
    })
    .catch((error) => {
      console.log(error);
    })
}
else{
  pokeName.style.visibility = 'visible';
  pokeID.style.visibility = 'hidden';
  pokeName.innerText = "No Input Detected";
  frontImage.src = "images/pokeball.png";
  backImage.src = "images/pokeball.png";
  currentID = -1;
  toggleButtons();
}
})

// Function for the previous button
previousButton?.addEventListener('click', () =>{
    const pokeURL = new URL('https://pokeapi.co/api/v2/pokemon/' + (currentID - 1));
    const request = new Request(pokeURL, {method: `GET`});

    fetch(request)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
        const str = data.name;
        const newStr = str[0].toUpperCase() + str.slice(1);
        // Sets the name to that of the current Pokemon
        pokeName.innerText = newStr;
        pokeID.innerText = "ID: " + data.id;
        currentID = data.id;
        toggleButtons();
        frontImage.src = data.sprites.front_default;
        backImage.src = data.sprites.back_default;
    })
    .catch((error) => {
      console.log(error);
    })
  })

  // Function for the next button
nextButton?.addEventListener('click', () =>{
  const pokeURL = new URL('https://pokeapi.co/api/v2/pokemon/' + (currentID + 1));
  const request = new Request(pokeURL, {method: `GET`});

  fetch(request)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
      const str = data.name;
      const newStr = str[0].toUpperCase() + str.slice(1);
      // Sets the name to that of the current Pokemon
      pokeName.innerText = newStr;
      pokeID.innerText = "ID: " + data.id;
      currentID = data.id;
      toggleButtons();
      frontImage.src = data.sprites.front_default;
      backImage.src = data.sprites.back_default;
  })
  .catch((error) => {
    console.log(error);
  })
})

// Function for when the reset button is pressed
resetButton?.addEventListener('click', () =>{
searchBar.value = "";
userInput = "";
pokeName.style.visibility = 'hidden';
pokeID.style.visibility = 'hidden';
frontImage.src = "images/pokeball.png"
backImage.src = "images/pokeball.png";
currentID = -1;
toggleButtons();
})

// Toggles the previous and next buttons on or off whenever necessary
function toggleButtons(){
  // Previous Button
  if(currentID <= 1){
    previousButton.style.visibility = 'hidden';
    }
    else{
    previousButton.style.visibility = 'visible';
    }
  // Next button
  if(currentID >= 1025 || currentID == -1){
    nextButton.style.visibility = 'hidden';
    }
    else{
    nextButton.style.visibility = 'visible';
    }
}

