let passengers = [
  { name: "Asha", age: 45 },
  { name: "Ramesh", age: 62 },
  { name: "Vikram", age: 30 },
  { name: "Geeta", age: 17 },
];

let seats = "s1,s2,s3,s4";   // for convert seat string

let output = document.getElementById("output");


//Passenger List
function passengerList() {
  let result = passengers
    .map(p => p.name + " - " + p.age)
    .join("<br>");

  output.innerHTML = result;
}


//Senior Citizen (< 60)
function seniorCitizen() {
  let result = passengers
    .filter(p => p.age > 60)
    .map(p => p.name)
    .join("<br>");

  output.innerHTML = result;
}


//Uppercase Name
function uppercaseNames() {
  let result = passengers
    .map(p => p.name.toUpperCase())
    .join("<br>");

  output.innerHTML = result;
}


//Total Age
function totalAge() {
  let total = passengers
    .reduce((sum, p) => sum + p.age, 0);

  output.innerHTML = "Total Age = " + total;
}


//Check All Adults
function checkAdults() {
  let allAdults = passengers
    .every(p => p.age <= 18);

  output.innerHTML = allAdults;
}

//Any Minor?
function anyMinor() {
  let minor = passengers
    .some(p => p.age < 18);

  output.innerHTML = minor;
}


//Convert Seat String to Array
function convertSeatString() {
  let seatArray = seats.split(",");

  output.innerHTML = seatArray.join("<br>");
}



//Add Extra Passenger
function addPassenger() {
  let name = document.getElementById("nameInput").value.trim();
  let age = parseInt(document.getElementById("ageInput").value);

  if (name === "" || isNaN(age)) {
    output.innerHTML = "Enter valid name and age ❌";
    return;
  }

  passengers.push({ name: name, age: age });

  output.innerHTML = "Passenger Added Successfully ✅";

  // clear inputs
  document.getElementById("nameInput").value = "";
  document.getElementById("ageInput").value = "";
}


//Separate First Passenger
function separateFirst() {
  let first = passengers.shift();  // removes first
  output.innerHTML = "Removed: " + first.name;
}