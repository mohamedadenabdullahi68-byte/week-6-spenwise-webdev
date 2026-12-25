
// Budget settings
const totalBudget = 10000;

// Array to store expense records
let expenses = [];

// Get HTML elements
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");

const totalExpensesDisplay = document.getElementById("totalExpenses");
const balanceDisplay = document.getElementById("balance");
const feedback = document.getElementById("feedback");
const expenseList = document.getElementById("expenseList");
const clearExpensesButton = document.getElementById("clearExpenses");

// Handle form submission
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    // Conditional validation
    if (name === "" || category === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    // Store expense in array
    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    // Update dashboard
    updateDashboard();

    // Reset form
    expenseForm.reset();
});

// Calculate and display dashboard information
function updateDashboard() {
    let total = 0;

    // Loop through expenses
    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    const balance = totalBudget - total;

    // Update DOM
    totalExpensesDisplay.textContent =
        "KSh " + total.toLocaleString();

    balanceDisplay.textContent =
        "KSh " + balance.toLocaleString();

    document.getElementById("budget").textContent =
        "KSh " + totalBudget.toLocaleString();

    // Conditional budgeting feedback
    if (total === 0) {
        feedback.textContent = "You have not recorded any expenses yet.";
    } else if (balance < 0) {
        feedback.textContent = "Warning! You have exceeded your budget.";
        feedback.style.color = "red";
    } else if (balance <= totalBudget * 0.2) {
        feedback.textContent = "Warning! Your remaining budget is running low.";
        feedback.style.color = "orange";
    } else {
        feedback.textContent = "Great job! You are managing your budget well.";
        feedback.style.color = "green";
    }

    displayExpenses();
}

// Display expense records
function displayExpenses() {
    expenseList.innerHTML = "";

    // Loop through array and display records
    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            `${expense.name} - ${expense.category} - KSh ${expense.amount.toLocaleString()}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Delete individual expense
        deleteButton.addEventListener("click", function() {
            expenses = expenses.filter(item => item.id !== expense.id);
            updateDashboard();
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);
    }
}

// Clear all expense records
clearExpensesButton.addEventListener("click", function() {
    if (expenses.length === 0) {
        alert("There are no expenses to clear.");
        return;
    }

    const confirmClear = confirm("Are you sure you want to clear all expenses?");

    if (confirmClear) {
        expenses = [];
        updateDashboard();
    }
});

// Initial dashboard display
updateDashboard();
