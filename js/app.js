// Select elements
const form = document.getElementById("transactionForm");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const subcategory = document.getElementById("subcategory");
const description = document.getElementById("description");
const transactionList = document.getElementById("transactionList");

const popup = document.getElementById("popup");
const addBtn = document.getElementById("addBtn");
const closeBtn = document.getElementById("closeBtn");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

// Load from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Edit tracking
let editId = null;

// Open popup
addBtn.onclick = () => {
  popup.classList.remove("hidden");
};

// Close popup
closeBtn.onclick = () => {
  popup.classList.add("hidden");
};

// Get selected category
function getCategory() {
  const selected = document.querySelector('input[name="category"]:checked');
  return selected ? selected.value : null;
}

// Add / Update transaction
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const txn = {
    id: Date.now(),
    amount: Number(amount.value),
    date: date.value,
    category: getCategory(),
    subcategory: subcategory.value,
    description: description.value
  };

  if (editId) {
    transactions = transactions.map(t =>
      t.id === editId ? { ...txn, id: editId } : t
    );
    editId = null;
  } else {
    transactions.push(txn);
  }

  // Save to localStorage
  localStorage.setItem("transactions", JSON.stringify(transactions));

  displayTransactions();

  form.reset();
  popup.classList.add("hidden");
});

// Display transactions
function displayTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((txn) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${txn.date}</td>
      <td>${txn.category}</td>
      <td>${txn.subcategory}</td>
      <td>${txn.description}</td>
      <td>₹${txn.amount}</td>
      <td>
        <button onclick="editTransaction(${txn.id})">Edit</button>
        <button onclick="deleteTransaction(${txn.id})">Delete</button>
      </td>
    `;

    transactionList.appendChild(row);
  });

  updateSummary();
}

// Delete transaction
function deleteTransaction(id) {
  if (confirm("Are you sure?")) {
    transactions = transactions.filter(t => t.id !== id);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
  }
}

// Edit transaction
function editTransaction(id) {
  const txn = transactions.find(t => t.id === id);

  amount.value = txn.amount;
  date.value = txn.date;
  subcategory.value = txn.subcategory;
  description.value = txn.description;

  document.querySelector(`input[name="category"][value="${txn.category}"]`).checked = true;

  editId = id;

  popup.classList.remove("hidden");
}

// Update summary
function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.category === "Income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  incomeEl.innerText = "₹" + income;
  expenseEl.innerText = "₹" + expense;
  balanceEl.innerText = "₹" + (income - expense);
}

// Set today's date
date.valueAsDate = new Date();

// Load data on page start
displayTransactions();