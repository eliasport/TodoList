const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true, 
});


function toastMessage(message, type = 'success') {
    Toast.fire({
        icon: type,
        title: message
    });
}

function confirmDialog(config) {

    return Swal.fire({
        title: config.title,
        icon: config.icon,
        text: config.text,
        showCancelButton: true,
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
    }).then(result => {
        if (result.isConfirmed) {
            config.CB();
        }
    });
}