const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const list = document.getElementById("list");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const addBtn = document.getElementById("addBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateValues() {
  const incomeTotal = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenseTotal = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const total = incomeTotal - expenseTotal;

  income.textContent = `₹${incomeTotal}`;
  expense.textContent = `₹${expenseTotal}`;
  balance.textContent = `₹${total}`;
}

function renderTransactions() {
  list.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.classList.add(t.type);
    li.innerHTML = `
      <span>${t.text} <br> <small>₹${t.amount}</small></span>
      <button class="delete-btn">✖</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
      transactions.splice(index, 1);
      saveTransactions();
      renderTransactions();
      updateValues();
    });

    list.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const desc = text.value.trim();
  const amt = parseFloat(amount.value.trim());
  const category = type.value;

  if (desc === "" || isNaN(amt)) {
    alert("Please enter valid description and amount");
    return;
  }

  const newTransaction = { text: desc, amount: amt, type: category };
  transactions.push(newTransaction);
  saveTransactions();
  renderTransactions();
  updateValues();
  text.value = "";
  amount.value = "";
});

renderTransactions();
updateValues();
