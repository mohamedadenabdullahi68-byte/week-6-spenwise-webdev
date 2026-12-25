
# SpendWise - Interactive Budget Tracker

## Project Description

SpendWise is an interactive budgeting application developed using HTML, CSS, and JavaScript. It helps users record expenses, monitor their spending, and manage their budgets effectively.

## Improvements Made This Week

The following improvements were made to SpendWise:

1. Added an interactive expense form.
2. Added the ability to record multiple expenses.
3. Added automatic calculation of total expenses.
4. Added automatic calculation of the remaining budget.
5. Added budget warnings and feedback messages.
6. Added the ability to delete individual expenses.
7. Added a button to clear all expense records.
8. Improved the dashboard using dynamic DOM manipulation.
9. Improved the design using CSS.

## How Conditionals Are Used

Conditional statements are used to make decisions based on the user's spending.

For example:

- If no expenses have been recorded, the application displays a welcome message.
- If expenses exceed the budget, a warning is displayed.
- If the remaining balance is low, the application displays a low-budget warning.
- If the user is within budget, a positive feedback message is displayed.

The project uses `if`, `else if`, and `else` statements.

## How Arrays Are Used

An array called `expenses` stores multiple expense records.

Each expense is stored as an object containing:

- Expense ID
- Expense name
- Expense amount
- Expense category

The `push()` method adds new expenses to the array, while `filter()` removes deleted expenses.

## How Loops Are Used

A `for` loop processes all stored expense records.

It is used to:

- Calculate total expenses.
- Go through each expense record.
- Display all expenses on the webpage.

This makes it easier to manage multiple expense records.

## How the DOM Is Updated

DOM manipulation allows JavaScript to update webpage content dynamically.

The project uses:

- `getElementById()` to select HTML elements.
- `textContent` to update dashboard information.
- `createElement()` to create expense records.
- `appendChild()` to display expense records.
- `innerHTML` to clear the expense list.

This allows the dashboard to update without reloading the webpage.

## How User Interactions Are Handled Through Events

The application uses JavaScript event listeners.

Examples include:

- `submit` event to add expenses.
- `click` event to delete individual expenses.
- `click` event to clear all expenses.

The `preventDefault()` method prevents the form from refreshing the page when submitted.

## Challenges Encountered and Solutions

### 1. Managing Multiple Expenses

Challenge: Storing multiple expense records separately would make the application difficult to manage.

Solution: Used an array of objects to store and manage expense records.

### 2. Calculating the Remaining Budget

Challenge: Updating the remaining balance whenever a new expense was added or deleted.

Solution: Created an `updateDashboard()` function that recalculates the total expenses and remaining balance.

### 3. Updating the Webpage Dynamically

Challenge: Displaying new expense records without refreshing the page.

Solution: Used DOM manipulation methods such as `createElement()`, `appendChild()`, and `textContent`.

### 4. Handling User Input

Challenge: Preventing empty or invalid expense entries.

Solution: Used conditional statements to validate user input before saving expenses.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Enter an expense name, amount, and category.
5. Click Add Expense.
6. View the updated dashboard and expense records.

## Conclusion

SpendWise demonstrates how JavaScript decision-making, arrays, loops, DOM manipulation, and event listeners can work together to create an interactive budgeting application.
