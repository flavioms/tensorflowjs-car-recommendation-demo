const worker = new Worker("worker.js");

function predictCar() {
  const age = Number(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const region = document.getElementById("region").value;
  const budgetRange = document.getElementById("budgetRange").value;

  worker.postMessage({ age, gender, region, budgetRange });
}

worker.onmessage = (event) => {
  const { type, label } = event.data;

  if (type === "ready") {
    const btn = document.getElementById("submitBtn");
    btn.disabled = false;
    btn.textContent = "Suggest Car";
    return;
  }

  if (type === "prediction") {
    document.getElementById("result").innerText = "Suggested: " + label;
  }
};