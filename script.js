async function submitFeedback() {
  const name = document.getElementById('username').value.trim();
  const feedback = document.getElementById('feedback').value.trim();
  const fileInput = document.getElementById('file');
  const responseDiv = document.getElementById('response');

  if (!name || !feedback || fileInput.files.length === 0) {
    responseDiv.innerHTML = '❗Please fill in name, feedback, and select a file.';
    return;
  }

  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.onloadend = async () => {
    const base64Data = reader.result.split(',')[1]; // Strip base64 prefix

    const payload = {
      name,
      feedback,
      filename: file.name,
      contentType: file.type,
      fileData: base64Data,
    };

    try {
      const res = await fetch('https://your_api_gateway_url_here', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (res.ok) {
        responseDiv.innerHTML = `✅ Upload successful. File key: ${result.key}`;
      } else {
        responseDiv.innerHTML = `❌ Upload failed: ${result.message || 'Unknown error'}`;
      }
    } catch (err) {
      responseDiv.innerHTML = `❌ Error: ${err.message}`;
    }
  };

  reader.readAsDataURL(file);
}
