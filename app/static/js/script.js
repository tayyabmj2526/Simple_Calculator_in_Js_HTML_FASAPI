async function calculate() {
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;
  const op = document.getElementById("operator").value;

  const response = await fetch(
    `/calculate?a=${a}&b=${b}&op=${encodeURIComponent(op)}`,
  );

  const data = await response.json();

  document.getElementById("result").innerText = "Result: " + data.result;
}
