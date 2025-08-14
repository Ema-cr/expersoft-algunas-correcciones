document.getElementById('uploadBtn').addEventListener('click', () => {
  const input = document.getElementById('fileInput');
  const file = input.files[0];

  if (!file) {
    alert('Select a CSV doc');
    return;
  }

  const formData = new FormData();
  formData.append('file', file);

  const statusDiv = document.getElementById('status');
  statusDiv.textContent = 'Uploading...';

  fetch('http://localhost:3000/charge/upload-csv', {
    method: 'POST',
    body: formData
  })
  .then(res => {
    if (!res.ok) throw new Error('Error uploading');
    return res.json();
  })
  .then(data => {
    statusDiv.textContent = `File processed. Rows inserted: ${data.total}`;
  })
  .catch(err => {
    console.error(err);
    statusDiv.textContent = 'error uploading file.';
  });
});
