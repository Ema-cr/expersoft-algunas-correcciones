const API_URL = 'http://localhost:3000/clients';
const msg = document.getElementById('msg');
const table = document.getElementById('clientsTable');
const tbody = table.querySelector('tbody');
const form = document.getElementById('createClientForm');


async function getAll() {
  msg.textContent = 'Loading clients...';
  table.style.display = 'none';
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Error getting clients');
    const clients = await res.json();

    if (clients.length === 0) {
      msg.textContent = 'There are no registered customers.';
      tbody.innerHTML = '';
      return;
    }

    tbody.innerHTML = clients.map(d => `
      <tr>
        <td>${c.client_id}</td>
        <td>${c.client_name}</td>
        <td>${c.email}</td>
        <td>${c.identification}</td>
        <td>${c.address}</td>
        <td>${c.phone}</td>
        
      </tr>
    `).join('');

    msg.textContent = '';
    table.style.display = '';
  } catch (error) {
    msg.textContent = 'Error loading clients.';
    console.error(error);
  }
}


form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const clientData = Object.fromEntries(formData.entries());

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(clientData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Error creating client');
    }

    alert('Client successfully created');
    form.reset();
    getAll();
  } catch (error) {
    alert('Error: ' + error.message);
  }
});
