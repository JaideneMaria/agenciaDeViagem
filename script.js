
let currentStep = 1;

function updateProgress() {

  document.getElementById("barra-progresso").value = currentStep;

  document.getElementById("texto-etapa").innerText =
    `Etapa ${currentStep} de 3`;

}

function nextStep() {

  document.getElementById(`step${currentStep}`).style.display = "none";

  currentStep++;

  document.getElementById(`step${currentStep}`).style.display = "block";

  updateProgress();

}

function previousStep() {

  document.getElementById(`step${currentStep}`).style.display = "none";

  currentStep--;

  document.getElementById(`step${currentStep}`).style.display = "block";

  updateProgress();

}
