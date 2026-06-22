// --- INICIO DE SESION ---
const loginForm = document.getElementById('walletLoginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const clave = document.getElementById('userPassword').value;
    const correo = document.getElementById('userEmail').value;

    if (correo === 'admin@alkewallet.com' && clave === 'wallet1234') {
      if (!localStorage.getItem('saldoWallet')) {
        localStorage.setItem('saldoWallet', '1500000');
      }
      alert('¡Acceso correcto!');
      window.location.href = 'dashboard.html';
    } else {
      alert('Credenciales incorrectas. Usa: admin@alkewallet.com y wallet1234');
    }
  });
}

// --- LOGICA DEL PANEL (DASHBOARD) ---
const saldoPantalla = document.getElementById('montoSaldo');
if (saldoPantalla) {
  let saldoActual = parseInt(localStorage.getItem('saldoWallet')) || 1500000;
  saldoPantalla.innerText = `$${saldoActual.toLocaleString('es-CL')}`;

  const formularioEnvio = document.getElementById('transferForm');
  formularioEnvio.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const monto = parseInt(document.getElementById('montoTransferir').value);
    const persona = document.getElementById('destinatario').value;

    if (monto > saldoActual) {
      alert('Error: No tienes fondos suficientes.');
      return;
    }
    if (monto <= 0) {
      alert('Ingresa un monto válido.');
      return;
    }

    saldoActual -= monto;
    localStorage.setItem('saldoWallet', saldoActual.toString());
    saldoPantalla.innerText = `$${saldoActual.toLocaleString('es-CL')}`;

    const tablaMovimientos = document.getElementById('listaMovimientos');
    const nuevaFila = `<tr><td>Transferencia a ${persona.split(' ')[0]}</td><td class="text-right text-danger">-$${monto.toLocaleString('es-CL')}</td></tr>`;
    tablaMovimientos.innerHTML = nuevaFila + tablaMovimientos.innerHTML;

    alert(`¡Transferencia realizada con éxito!`);
    formularioEnvio.reset();
  });
}