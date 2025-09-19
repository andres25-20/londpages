document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reservaForm');
  const tableBody = document.querySelector('#reservasTable tbody');

  const showAlert = (msg, type='success') => {
    Swal.fire({
      text: msg,
      icon: type, 
      confirmButtonColor: '#3085d6',
      timer: 2500,
      timerProgressBar: true,
      showConfirmButton: false
    });
  };

  function escapeHtml(unsafe) {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  async function loadReservas(){
    try {
      const res = await fetch('reservas_list.php');
      const json = await res.json();
      if (!json.success) { 
        tableBody.innerHTML = '<tr><td colspan="7">Error al cargar.</td></tr>'; 
        return; 
      }
      tableBody.innerHTML = '';
      json.data.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.id}</td>
          <td>${escapeHtml(r.nombre + ' ' + r.apellido)}</td>
          <td>${escapeHtml(r.habitacion)}</td>
          <td>${escapeHtml(r.fecha_ingreso)}</td>
          <td>${escapeHtml(r.fecha_salida)}</td>
          <td>$${Number(r.precio).toFixed(2)}</td>
          <td><button data-id="${r.id}" class="btn btn-sm btn-outline-danger btn-delete">Eliminar</button></td>
        `;
        tableBody.appendChild(tr);
      });

      document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-id');

          Swal.fire({
            title: '¿Eliminar reserva?',
            text: `Se eliminará la reserva #${id}. Esta acción no se puede deshacer.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
          }).then(async (result) => {
            if (result.isConfirmed) {
              try {
                const form = new FormData();
                form.append('id', id);
                const res2 = await fetch('reservas_delete.php', {method:'POST', body: form});
                const j2 = await res2.json();
                if (j2.success) {
                  showAlert('Reserva eliminada correctamente', 'success');
                  loadReservas();
                } else {
                  showAlert(j2.message || 'Error al eliminar', 'error');
                }
              } catch (err) {
                showAlert('Error de red al eliminar', 'error');
              }
            }
          });
        });
      });
    } catch (err) {
      tableBody.innerHTML = '<tr><td colspan="7">Error de red al cargar reservas.</td></tr>';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);

    
    const fi = fd.get('fecha_ingreso');
    const fs = fd.get('fecha_salida');
    if (!fi || !fs || new Date(fs) <= new Date(fi)) {
      showAlert('La fecha de salida debe ser posterior a la fecha de ingreso.', 'warning');
      return;
    }

    try {
      const resp = await fetch('reservas_create.php', { method: 'POST', body: fd });
      const j = await resp.json();
      if (j.success) {
        showAlert('Reserva creada correctamente', 'success');
        form.reset();
        loadReservas();
      } else {
        showAlert(j.message || 'No se pudo crear la reserva.', 'error');
      }
    } catch (err) {
      showAlert('Error de red al crear reserva.', 'error');
    }
  });

  
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if (href.length>1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  
  loadReservas();
});
