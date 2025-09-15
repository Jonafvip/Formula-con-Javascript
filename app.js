const userInput = document.getElementById("userInput");
const emailImput = document.getElementById("emailImput");
const password1 = document.getElementById("password");
const btnEnviar = document.getElementById("btnEnviar");

btnEnviar.addEventListener("click", () => {
    enviarDatos();
    password()
});

function enviarDatos() {
    let user = userInput.value;

    if (user.trim() === "" || user === null) {
        alert("El usuario no puede estar vacio");
    } else if (user.length > 10) {
        alert("El usuario no puede tener mas de 10 caracteres");
    }
}
function password() {
    let passwordUser = password1.value;
    let re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){8,15}$/;

    if (passwordUser.trim() === "" || passwordUser === null) {
        alert("La contraseña no debe estar vacia");
    } else if (!re.test(passwordUser)) {
        alert("La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.");
    }else{
        alert("Registrado")
    }
}




