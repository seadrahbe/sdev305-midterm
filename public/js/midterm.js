document.addEventListener('DOMContentLoaded', (event) => {

    const today = new Date().toISOString().split("T")[0];

    document.getElementById("departure").setAttribute("min", today);
});

document.getElementById("travel-form").onsubmit = () => {
  
  clearErrors();

  let isValid = true;

  // Validate destination
  let destination = document.getElementById("destination").value;
  if(destination === "none") {
      document.getElementById("err-destination").style.display = "inline";
      isValid = false;
  }

    // Validate travelers
  let travelers = document.getElementById("travelers").value;
  if(travelers <= 0) {
      document.getElementById("err-travelers").style.display = "inline";
      isValid = false;
  } 

  return isValid;

}

function clearErrors() {
    let errors = document.getElementsByClassName("err");
    for (let i = 0; i<errors.length; i++) {
        errors[i].style.display = "none";
    }
}

