const msg = document.getElementById('msg');
const table = document.getElementById('transactionsTable');
const tbody = table.querySelector('tbody');
const form = document.getElementById('createTransactionForm');

const API_URL = 'http://localhost:3000/transactions';

async function getTransaction() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Error getting transactions');
  return await res.json();
}

async function createTransaction(data) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error creating transaction');
  }
  return await res.json();
}

async function deleteTransaction(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error deleting quote');
  }
  return await res.json();
}


async function loadTransaction() {
  msg.textContent = 'Loading quotes...';
  table.style.display = 'none';
  try {
    const transactions = await getTransaction();
    if (transactions.length === 0) {
      msg.textContent = 'There are no transactions recorded.';
      tbody.innerHTML = '';
      return;
    }
    tbody.innerHTML = transactions
      .map(
        (a) => `
      <tr data-id="${t.trans_id}">
        <td>${t.trans_id}</td>
        <td>${t.client_name || t.client_id}</td>
        <td>${a.client_name || t.client_id}</td>
        <td>${t.amount}</td>
        <td>${t.state}</td>
        <td>${t.trans_type}</td>
        <td>${a.id_plat}</td>
        <td>${a.client_id}</td>
        <td>
          <button onclick="handleEdit(${t.trans_id})">Edit</button>
          <button onclick="handleDelete(${t.trans_id})">Delete</button>
        </td>
      </tr>
    `
      )
      .join('');
    msg.textContent = '';
    table.style.display = '';
  } catch (error) {
    msg.textContent = 'Error loading quotes.';
    console.error(error);
  }
}


form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const transactionData = Object.fromEntries(formData.entries());

  try {
    await createTransaction(transactionData);
    form.reset();
    loadTransaction();
  } catch (error) {
    alert('Error creating transaction ' + error.message);
  }
});

async function handleDelete(id) {
  if (!confirm('Are you sure you want to delete this transaction?')) return;
  try {
    await deleteTransaction(id);
    loadTransaction();
  } catch (error) {
    alert('Error deleting quote: ' + error.message);
  }
}

loadTransaction();
