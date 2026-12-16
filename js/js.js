const form = document.querySelector('#form');
const form2 = document.querySelector("#form2");
const sentence = document.querySelector(".sentence");

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);
  form.reset();

    let rating = 3
    let newSentence = `You selected ${dataObject.rating} out of 5`;
    sentence.textContent = newSentence;
    console.log(newSentence);
   

  form.classList.add("hidden");
  form2.classList.remove("hidden");
}

form.addEventListener("submit", onFormSubmit);
