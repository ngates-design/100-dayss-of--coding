
const Inpname = document.getElementById("name");
const email = document.getElementById("email");

Inpname.addEventListener("input", function(event) {
  // Check if the input value is empty after trimming whitespace
  if (event.target.value.trim() === "") {
    alert("Fill in name field");
  }
});
  
  

email.addEventListener("input", function(event) {
  event.preventDefault();
});















 
