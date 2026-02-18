let usuario = document.getElementById("usuario");
let mensaje = document.getElementById("mensaje");

usuario.addEventListener("input", function(e){

    let valorOriginal = this.value;

    this.value = this.value.toLowerCase().replace(/[^a-záéíóúñ]/gi, "");

    if(valorOriginal !== this.value && this.value !== ""){
        this.style.borderColor = "red";
        this.style.boxShadow = "0 0 5px red";
        mensaje.textContent = "No se permiten números ni símbolos";
    } 
    else if(this.value){
        this.style.borderColor = "green";
        this.style.boxShadow = "0 0 5px green";
        mensaje.textContent = "Usuario correcto";
    } 
    else {
        this.style.borderColor = "yellow";
        this.style.boxShadow = "0 0 5px yellow";
        mensaje.textContent = "Campo requerido";
    }

});



let password = document.getElementById("password");
let mensajePassword = document.getElementById("mensajePassword");

password.addEventListener("input", function(){

    let valor = this.value;

    if(valor.length === 0){
        this.style.borderColor = "yellow";
        this.style.boxShadow = "0 0 5px yellow";
        mensajePassword.textContent = "Campo requerido";
    }
    else if(valor.length < 10){
        this.style.borderColor = "red";
        this.style.boxShadow = "0 0 5px red";
        mensajePassword.textContent = "La contraseña debe tener mínimo 10 caracteres";
    }
    else{
        this.style.borderColor = "green";
        this.style.boxShadow = "0 0 5px green";
        mensajePassword.textContent = "Contraseña válida";
    }

});
    





 