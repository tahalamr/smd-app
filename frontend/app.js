const balancesList = document.getElementById("balances");
const transactionsBody = document.getElementById("transactions");
const form = document.getElementById("new-transaction");
const errorBox = document.getElementById("error");

function describeError(body, status) {
  if (body && typeof body.detail === "string") {
    return body.detail;
  }
  if (body && Array.isArray(body.detail)) {
    return body.detail
      .map((item) => item.loc.slice(1).join(".") + ": " + item.msg)
      .join("; ");
  }
  return "The request failed with status " + status;
}

async function request(path, options) {
  const response = await fetch(API_BASE + path, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(describeError(body, response.status));
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

function renderBalances(accounts) {
  balancesList.replaceChildren();
  for (const account of accounts) {
    const item = document.createElement("li");
    item.textContent = account.name + ": " + account.balance + " €";
    balancesList.append(item);
  }
}

function renderTransactions(transactions) {
  transactionsBody.replaceChildren();
  for (const transaction of transactions) {
    const row = document.createElement("tr");
    const values = [
      transaction.date,
      transaction.account,
      transaction.description,
      transaction.category,
      transaction.amount,
    ];
    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }

    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTransaction(transaction.id));
    deleteCell.append(deleteButton);
    row.append(deleteCell);

    transactionsBody.append(row);
  }
}

async function loadData() {
  try {
    const accounts = await request("/api/accounts");
    const transactions = await request("/api/transactions");
    renderBalances(accounts);
    renderTransactions(transactions);
    errorBox.textContent = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
}

async function deleteTransaction(id) {
  try {
    await request("/api/transactions/" + id, { method: "DELETE" });
    await loadData();
  } catch (error) {
    errorBox.textContent = error.message;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  try {
    await request("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    form.reset();
    await loadData();
  } catch (error) {
    errorBox.textContent = error.message;
  }
});

loadData();
