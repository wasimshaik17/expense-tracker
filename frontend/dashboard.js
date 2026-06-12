const loggedInUser = JSON.parse(

  localStorage.getItem("user")

);

const token = localStorage.getItem("token");

if (!loggedInUser || !token) {

  window.location.href = "login.html";

}



document.getElementById("welcomeText").innerText =

  `Welcome ${loggedInUser.name}`;



const expenseForm = document.getElementById("expenseForm");

const expenseList = document.getElementById("expenseList");

const totalAmount = document.getElementById("totalAmount");

const searchInput = document.getElementById("searchInput");

const filterCategory = document.getElementById("filterCategory");



let total = 0;

let allExpenses = [];

let expenseChart;



/* =========================
   ADD EXPENSE
========================= */

expenseForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const expenseData = {

    title: document.getElementById("title").value,

    description: document.getElementById("description").value,

    amount: document.getElementById("amount").value,

    category: document.getElementById("category").value,

    expense_date: new Date()
      .toISOString()
      .split("T")[0],

    expense_time: new Date()
      .toTimeString()
      .split(" ")[0],

    user_id: loggedInUser.id

  };

  try {

    const response = await fetch(

      "http://localhost:5001/api/expenses/add",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

          Authorization: token

        },

        body: JSON.stringify(expenseData)

      }

    );

    const data = await response.json();

    alert(data.message);

    expenseForm.reset();

    loadExpenses();

  } catch (error) {

    console.log(error);

    alert("Expense Add Failed");

  }

});



/* =========================
   LOAD EXPENSES
========================= */

async function loadExpenses() {

  try {

    const response = await fetch(

      `http://localhost:5001/api/expenses/all/${loggedInUser.id}`,

      {

        headers: {

          Authorization: token

        }

      }

    );

    const expenses = await response.json();

    allExpenses = expenses;

    displayExpenses(expenses);

  } catch (error) {

    console.log(error);

  }

}



/* =========================
   DISPLAY EXPENSES
========================= */

function displayExpenses(expenses) {

  expenseList.innerHTML = "";

  total = 0;

  expenses.forEach((expense) => {

    total += Number(expense.amount);

    const expenseCard = document.createElement("div");

    expenseCard.classList.add("expense-card");

    expenseCard.innerHTML = `

      <h3>${expense.title}</h3>

      <p>${expense.description}</p>

      <p>₹ ${expense.amount}</p>

      <p>Category: ${expense.category}</p>

      <p>Date: ${expense.expense_date}</p>

      <p>Time: ${expense.expense_time}</p>

      <button onclick="deleteExpense(${expense.id})">
        Delete
      </button>

    `;

    expenseList.appendChild(expenseCard);

  });

  totalAmount.innerText = `Total: ₹${total}`;

  renderChart(expenses);

}



/* =========================
   DELETE EXPENSE
========================= */

async function deleteExpense(id) {

  try {

    const response = await fetch(

      `http://localhost:5001/api/expenses/delete/${id}`,

      {

        method: "DELETE",

        headers: {

          Authorization: token

        }

      }

    );

    const data = await response.json();

    alert(data.message);

    loadExpenses();

  } catch (error) {

    console.log(error);

  }

}



/* =========================
   MONTHLY CHART
========================= */

function renderChart(expenses) {

  const monthlyTotals = {};

  expenses.forEach((expense) => {

    const month = new Date(
      expense.expense_date
    ).toLocaleString("default", {

      month: "short"

    });

    if (!monthlyTotals[month]) {

      monthlyTotals[month] = 0;

    }

    monthlyTotals[month] += Number(expense.amount);

  });

  const labels = Object.keys(monthlyTotals);

  const data = Object.values(monthlyTotals);

  const ctx = document
    .getElementById("expenseChart")
    .getContext("2d");

  if (expenseChart) {

    expenseChart.destroy();

  }

  expenseChart = new Chart(ctx, {

    type: "bar",

    data: {

      labels: labels,

      datasets: [

        {

          label: "Monthly Expenses",

          data: data,

          borderWidth: 1

        }

      ]

    },

    options: {

      responsive: true

    }

  });

}



/* =========================
   SEARCH
========================= */

searchInput.addEventListener("input", function() {

  const searchValue = searchInput.value.toLowerCase();

  const filteredExpenses = allExpenses.filter((expense) => {

    return expense.title
      .toLowerCase()
      .includes(searchValue);

  });

  displayExpenses(filteredExpenses);

});



/* =========================
   CATEGORY FILTER
========================= */

filterCategory.addEventListener("change", function() {

  const selectedCategory = filterCategory.value;

  if (selectedCategory === "All") {

    displayExpenses(allExpenses);

    return;

  }

  const filteredExpenses = allExpenses.filter((expense) => {

    return expense.category === selectedCategory;

  });

  displayExpenses(filteredExpenses);

});



/* =========================
   LOGOUT
========================= */

function logout() {

  localStorage.removeItem("user");

  localStorage.removeItem("token");

  window.location.href = "login.html";

}



/* =========================
   DARK MODE
========================= */

function toggleDarkMode() {

  document.body.classList.toggle("dark-mode");

}



loadExpenses();