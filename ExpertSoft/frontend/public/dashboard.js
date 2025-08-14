document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-clientss').addEventListener('click', async () => {
    await fetchAndShow('http://localhost:3000/clients', 'Clients');
  });


  document.getElementById('btn-transactions').addEventListener('click', async () => {
    await fetchAndShow('http://localhost:3000/transaction', 'Transactions');
  });
});

async function fetchAndShow(url, title) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `<em>Loading ${title}...</em>`;
  try {
    const res = await fetch(url, { credentials: 'include' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error');
    resultDiv.innerHTML = `<h2>${title}</h2><pre>${JSON.stringify(data, null, 2)}</pre>`;
  } catch (err) {
    resultDiv.innerHTML = `<span style="color:red;">${err.message}</span>`;
  }
}