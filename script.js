let consultas = [];
let farmacia = [];

function getRegistro(tipo, index) {
  return tipo === 'consulta' ? consultas[index] : farmacia[index];
}

function registrarConsulta() {
  const nombre = document.getElementById('nombreConsulta').value.trim();
  const dni = document.getElementById('dniConsulta').value.trim();
  const motivo = document.getElementById('motivoConsulta').value.trim();

  if (!validarCampos(nombre, dni, motivo)) return;

  consultas.push({ nombre, dni, motivo });
  mostrarConsultas();
  actualizarListaPacientesFarmacia();
  limpiarCampos(['nombreConsulta', 'dniConsulta', 'motivoConsulta']);
}

function registrarFarmacia() {
  const nombre = document.getElementById('nombreFarmacia').value;
  const dni = document.getElementById('dniFarmacia').value.trim();
  const medicamento = document.getElementById('medicamento').value;

  if (!validarCampos(nombre, dni, medicamento)) return;

  farmacia.push({ nombre, dni, medicamento });
  mostrarFarmacia();
  limpiarCampos(['nombreFarmacia', 'dniFarmacia', 'medicamento']);
}

function mostrarConsultas() {
  const tabla = document.getElementById('tablaConsulta');
  tabla.innerHTML = '';
  consultas.forEach((c, i) => {
    tabla.innerHTML += `<tr id="consulta-row-${i}">
      <td>${c.nombre}</td>
      <td>${c.dni}</td>
      <td>${c.motivo}</td>
      <td>
        <button class="btn btn-warning btn-sm me-2" onclick="editarRegistro('consulta', ${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarConsulta(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function mostrarFarmacia() {
  const tabla = document.getElementById('tablaFarmacia');
  tabla.innerHTML = '';
  farmacia.forEach((f, i) => {
    tabla.innerHTML += `<tr id="farmacia-row-${i}">
      <td>${f.nombre}</td>
      <td>${f.dni}</td>
      <td>${f.medicamento}</td>
      <td>
        <button class="btn btn-warning btn-sm me-2" onclick="editarRegistro('farmacia', ${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarFarmacia(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function eliminarConsulta(index) {
  if (confirm(`¿Estás seguro de que quieres eliminar la consulta de ${consultas[index].nombre} (DNI: ${consultas[index].dni})?`)) {
    consultas.splice(index, 1);
    mostrarConsultas();
    actualizarListaPacientesFarmacia();
  }
}

function eliminarFarmacia(index) {
  if (confirm(`¿Estás seguro de que quieres eliminar el registro de farmacia de ${farmacia[index].nombre} (DNI: ${farmacia[index].dni})?`)) {
    farmacia.splice(index, 1);
    mostrarFarmacia();
  }
}

function editarRegistro(tipo, index) {
  const data = getRegistro(tipo, index);
  const rowId = `${tipo}-row-${index}`;
  const row = document.getElementById(rowId);

  if (row.querySelector('.btn-success')) {
    alert("Ya hay un registro en edición. Termina o cancela esa edición primero.");
    return;
  }

  row.dataset.originalContent = row.innerHTML; 
  
  if (tipo === 'consulta') {
    row.innerHTML = `
      <td><input type="text" id="edit-nombre-${index}" class="form-control form-control-sm" value="${data.nombre}"></td>
      <td><input type="text" id="edit-dni-${index}" class="form-control form-control-sm" value="${data.dni}"></td>
      <td><input type="text" id="edit-motivo-${index}" class="form-control form-control-sm" value="${data.motivo}"></td>
      <td>
        <button class="btn btn-success btn-sm me-2" onclick="guardarEdicionConsulta(${index})">Guardar</button>
        <button class="btn btn-secondary btn-sm" onclick="cancelarEdicion('${tipo}', ${index})">Cancelar</button>
      </td>
    `;
  } else if (tipo === 'farmacia') {
    row.innerHTML = `
      <td>${data.nombre}</td> 
      <td><input type="text" id="edit-dni-${index}" class="form-control form-control-sm" value="${data.dni}"></td>
      <td><input type="text" id="edit-medicamento-${index}" class="form-control form-control-sm" value="${data.medicamento}"></td>
      <td>
        <button class="btn btn-success btn-sm me-2" onclick="guardarEdicionFarmacia(${index})">Guardar</button>
        <button class="btn btn-secondary btn-sm" onclick="cancelarEdicion('${tipo}', ${index})">Cancelar</button>
      </td>
    `;
  }
}

function guardarEdicionConsulta(index) {
  const nombre = document.getElementById(`edit-nombre-${index}`).value.trim();
  const dni = document.getElementById(`edit-dni-${index}`).value.trim();
  const motivo = document.getElementById(`edit-motivo-${index}`).value.trim();

  if (!validarCampos(nombre, dni, motivo)) return;

  consultas[index] = { nombre, dni, motivo };
  mostrarConsultas();
  actualizarListaPacientesFarmacia(); 
}

function guardarEdicionFarmacia(index) {
  const nombre = farmacia[index].nombre; 
  const dni = document.getElementById(`edit-dni-${index}`).value.trim();
  const medicamento = document.getElementById(`edit-medicamento-${index}`).value.trim();

  if (!validarCampos(nombre, dni, medicamento)) return; 

  farmacia[index] = { nombre, dni, medicamento };
  mostrarFarmacia();
}

function cancelarEdicion(tipo, index) {
  const rowId = `${tipo}-row-${index}`;
  const row = document.getElementById(rowId);
  row.innerHTML = row.dataset.originalContent; 
  delete row.dataset.originalContent;
}

function validarCampos(nombre, dni, campoExtra) {
  if (nombre === '' || dni === '' || campoExtra === '') {
    alert("Todos los campos son obligatorios.");
    return false;
  }
  if (dni.length !== 8 || isNaN(dni)) {
    alert("DNI inválido. Debe tener 8 dígitos numéricos.");
    return false;
  }
  return true;
}

function limpiarCampos(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el.tagName === 'SELECT') {
      el.selectedIndex = 0;
    } else {
      el.value = '';
    }
  });
}

function actualizarListaPacientesFarmacia() {
  const select = document.getElementById('nombreFarmacia');
  select.innerHTML = '<option value="">Seleccione un paciente</option>';
  const nombresUnicos = new Set(consultas.map(c => c.nombre)); 

  nombresUnicos.forEach(nombre => {
    const option = document.createElement('option');
    option.value = nombre;
    option.textContent = nombre;
    select.appendChild(option);
  });
  
  actualizarDniFarmacia(); 
}

function actualizarDniFarmacia() {
  const nombreSeleccionado = document.getElementById('nombreFarmacia').value;
  const paciente = consultas.find(c => c.nombre === nombreSeleccionado); 
  document.getElementById('dniFarmacia').value = paciente ? paciente.dni : '';
}

mostrarConsultas();
mostrarFarmacia();
actualizarListaPacientesFarmacia();