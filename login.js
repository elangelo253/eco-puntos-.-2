/* =========================================
   ECOPUNTOS
   LOGIN
========================================= */


/* =========================================
   ELEMENTOS
========================================= */

const formLogin =
    document.getElementById(
        "formLogin"
    );


const inputCorreo =
    document.getElementById(
        "correo"
    );


const inputPassword =
    document.getElementById(
        "password"
    );


const botonVerPassword =
    document.getElementById(
        "verPassword"
    );


const mensaje =
    document.getElementById(
        "mensaje"
    );



/* =========================================
   SI YA TIENE SESIÓN
========================================= */

if (

    localStorage.getItem(
        "sesionEcoPuntos"
    )

    ===

    "activa"

) {

    window.location.href =
        "index.html";

}



/* =========================================
   MOSTRAR CONTRASEÑA
========================================= */

botonVerPassword
.addEventListener(

    "click",

    function() {


        if (

            inputPassword.type ===
            "password"

        ) {

            inputPassword.type =
                "text";

            botonVerPassword.textContent =
                "🙈";


        } else {

            inputPassword.type =
                "password";

            botonVerPassword.textContent =
                "👁️";

        }

    }

);



/* =========================================
   LOGIN
========================================= */

formLogin
.addEventListener(

    "submit",

    function(event) {


        event.preventDefault();


        /* OBTENER DATOS */

        const correo =

            inputCorreo
            .value
            .trim()
            .toLowerCase();


        const password =

            inputPassword
            .value;


        /* VALIDACIÓN */

        if (

            correo === ""

            ||

            password === ""

        ) {

            mostrarMensaje(

                "❌ Completa todos los campos.",

                "error"

            );

            return;

        }


        /* BUSCAR CUENTA */

        const cuentaGuardada =

            localStorage.getItem(
                "cuentaEcoPuntos"
            );


        /* NO EXISTE CUENTA */

        if (!cuentaGuardada) {

            mostrarMensaje(

                "❌ No existe ninguna cuenta. Primero debes registrarte.",

                "error"

            );

            return;

        }


        let cuenta;


        try {

            cuenta =
                JSON.parse(
                    cuentaGuardada
                );


        } catch (error) {

            mostrarMensaje(

                "❌ Ocurrió un problema con la cuenta guardada.",

                "error"

            );

            return;

        }


        /* COMPROBAR CORREO */

        if (

            correo !==
            cuenta.correo

        ) {

            mostrarMensaje(

                "❌ El correo electrónico no es correcto.",

                "error"

            );

            return;

        }


        /* COMPROBAR CONTRASEÑA */

        if (

            password !==
            cuenta.password

        ) {

            mostrarMensaje(

                "❌ La contraseña es incorrecta.",

                "error"

            );

            return;

        }


        /* LOGIN CORRECTO */

        localStorage.setItem(

            "sesionEcoPuntos",

            "activa"

        );


        mostrarMensaje(

            "✅ Inicio de sesión correcto. Entrando a EcoPuntos...",

            "correcto"

        );


        /* REDIRECCIONAR */

        setTimeout(

            function() {

                window.location.href =
                    "index.html";

            },

            700

        );

    }

);



/* =========================================
   MOSTRAR MENSAJE
========================================= */

function mostrarMensaje(

    texto,

    tipo

) {

    mensaje.textContent =
        texto;


    mensaje.className =

        "mensaje "

        +

        tipo;

}