$(document).ready(function() {

    if (!localStorage.getItem('saldo')) {
        localStorage.setItem('saldo', '60000');
    }

    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        const email = $('#email').val();
        const password = $('#password').val();
        const $mensajeError = $('#mensajeError');

        const USER_CORRECTO = "test@test.com";
        const PASS_CORRECTA = "123456";

        $mensajeError.hide();
        $('#password').removeClass('is-invalid');

        if (email === USER_CORRECTO && password === PASS_CORRECTA) {
            window.location.href = 'menu.html';
        } else {
            $mensajeError.text("Correo o contraseña incorrectos").fadeIn();
            $('#password').addClass('is-invalid');
        }
    });

    $('#password, #email').on('input', function() {
        $('#mensajeError').fadeOut();
        $(this).removeClass('is-invalid');
    });

    const $saldoTexto = $('.text-success.fw-bold');
    if ($saldoTexto.length > 0) {
        const saldo = parseInt(localStorage.getItem('saldo')) || 0;
        $saldoTexto.text(`$${saldo.toLocaleString('es-CL')}`);
    }

    $('#depositForm').on('submit', function(e) {
        e.preventDefault();
        const monto = parseInt($('#depositAmount').val());
        let saldoActual = parseInt(localStorage.getItem('saldo')) || 0;

        if (monto > 0) {
            const nuevoSaldo = saldoActual + monto;
            localStorage.setItem('saldo', nuevoSaldo);
            
            $('#successMessage').fadeIn().text(`¡Depósito de $${monto.toLocaleString()} exitoso!`);
            setTimeout(() => { window.location.href = 'menu.html'; }, 1500);
        }
    });

    function cargarContactos(filtro = "") {
        const $lista = $('#contactList');
        let contactos = JSON.parse(localStorage.getItem('contactos')) || [
            { nombre: "John Doe", cbu: "123456789", alias: "john.pago", banco: "ABC Bank" },
            { nombre: "Jane Smith", cbu: "987654321", alias: "jane.wallet", banco: "XYZ Bank" }
        ];

        $lista.empty();
        
        const filtrados = contactos.filter(c => 
            c.nombre.toLowerCase().includes(filtro.toLowerCase()) || 
            c.alias.toLowerCase().includes(filtro.toLowerCase())
        );

        $.each(filtrados, function(i, c) {
            const item = `
                <button class="list-group-item list-group-item-action contact-item" 
                        data-nombre="${c.nombre}" data-cbu="${c.cbu}">
                    <div class="fw-bold">${c.nombre}</div>
                    <div class="small-details">Alias: ${c.alias} • ${c.banco}</div>
                </button>`;
            $lista.append(item);
        });
    }

    cargarContactos();

    $('#searchContact').on('input', function() {
        cargarContactos($(this).val());
    });

    $(document).on('click', '.contact-item', function() {
        $('.contact-item').removeClass('active bg-primary text-white'); 
        $(this).addClass('active bg-primary text-white'); 
        contactoSeleccionado = $(this).data('nombre');
        $('#nombreDestino').text(contactoSeleccionado);
        
        $('#wrapperBtnEnviar').fadeIn();
    });

    $('#btnAbrirModalEnvio').on('click', function() {
        $('#modalConfirmarEnvio').modal('show');
    });

    $('#formNuevoContacto').on('submit', function(e) {
        e.preventDefault();
        
        const nombre = $('#regNombre').val().trim();
        const cbu = $('#regCBU').val().trim();
        const alias = $('#regAlias').val().trim();
        const banco = $('#regBanco').val().trim();

        if (nombre === "" || cbu.length < 4 || alias === "" || banco === "") {
            alert("Por favor, complete los campos correctamente. El CBU debe ser válido.");
            return;
        }

        const nuevo = { nombre, cbu, alias, banco };
        let contactos = JSON.parse(localStorage.getItem('contactos')) || [];
        contactos.push(nuevo);
        localStorage.setItem('contactos', JSON.stringify(contactos));

        bootstrap.Modal.getInstance($('#modalNuevoContacto')[0]).hide();
        this.reset();
        cargarContactos();
    });

    $('#btnFinalizarEnvio').on('click', function() {
        const monto = parseInt($('#montoTransferir').val());
        const saldoActual = parseInt(localStorage.getItem('saldo')) || 0;

        if (monto > 0 && monto <= saldoActual) {
            localStorage.setItem('saldo', saldoActual - monto);
            
            bootstrap.Modal.getInstance($('#modalConfirmarEnvio')[0]).hide();
            
            $('#confirmacionFinal').fadeIn();
            
            $('#wrapperBtnEnviar').hide();
            
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 2500);
        } else {
            alert("Saldo insuficiente o monto inválido");
        }
    });

    $(document).on('click', '.contact-item', function() {
        const nombre = $(this).data('nombre');
        $('#nombreDestino').text(nombre);
        if (typeof bootstrap !== 'undefined') {
            const modalEnvio = new bootstrap.Modal(document.getElementById('modalConfirmarEnvio'));
            modalEnvio.show();
        }
    });

    $('#btnFinalizarEnvio').on('click', function() {
        const monto = parseInt($('#montoTransferir').val());
        let saldoActual = parseInt(localStorage.getItem('saldo')) || 0;

        if (monto > 0 && monto <= saldoActual) {
            localStorage.setItem('saldo', saldoActual - monto);
            alert("Transferencia exitosa");
            window.location.href = 'menu.html';
        } else {
            alert("Monto inválido o saldo insuficiente");
        }
    });

    $('.btn-nav').on('click', function() {
        const url = $(this).data('url');
        const nombre = $(this).data('name');
        $('#statusLabel').text(`Redirigiendo a ${nombre}...`).fadeIn();
        setTimeout(() => { window.location.href = url; }, 1000);
    });
     });