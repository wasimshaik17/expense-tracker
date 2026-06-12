const form = document.getElementById("expense-form");

const expenseList = document.getElementById("expense-list");

form.addEventListener("submit", addExpense);

function addExpense(event) {

  event.preventDefault();

  const title = document.getElementById("title").value;

  const amount = document.getElementById("amount").value;

  const expenseDiv = document.createElement("div");

  expenseDiv.classList.add("expense-item");

  expenseDiv.innerHTML = `
    <span>${title} - ₹${amount}</span>

    <button onclick="deleteExpense(this)">
      Delete
    </button>
  `;

  expenseList.appendChild(expenseDiv);

  form.reset();
}

function deleteExpense(button) {
  button.parentElement.remove();
}