const form = document.getElementById('formUpload');
    const feedback = document.getElementById('feedback');
    const previewContainer = document.getElementById('previewContainer');
    const imgPreview = document.getElementById('imgPreview');
    const btnSubmit = document.getElementById('btnSubmit');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      feedback.style.display = 'none';
      previewContainer.style.display = 'none';
      btnSubmit.disabled = true;
      btnSubmit.innerText = 'Subiendo...';

      try {
        const response = await fetch('/upload', {
          method: 'POST',
          body: formData
        });

        const data = await response.json();

        feedback.style.display = 'block';
        if (response.ok && data.ok) {
          feedback.className = 'alert alert-success';
          feedback.textContent = `${data.mensaje} (${data.archivo})`;
          imgPreview.src = data.ruta;
          previewContainer.style.display = 'block';
          form.reset();
        } else {
          feedback.className = 'alert alert-danger';
          feedback.textContent = data.mensaje || 'Ocurrió un error en la subida.';
        }
      } catch (error) {
        feedback.style.display = 'block';
        feedback.className = 'alert alert-danger';
        feedback.textContent = 'Error de conexión con el servidor.';
      } finally {
        btnSubmit.disabled = false;
        btnSubmit.innerText = 'Subir al Servidor';
      }
    });