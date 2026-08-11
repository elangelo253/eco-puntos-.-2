/* =========================================
   ECOPUNTOS
   REGISTRO
========================================= */


/* =========================================
   ELEMENTOS
========================================= */

const formRegistro =

    document.getElementById(
        "formRegistro"
    );


const nombreInput =

    document.getElementById(
        "nombre"
    );


const correoInput =

    document.getElementById(
        "correo"
    );


const ciudadInput =

    document.getElementById(
        "ciudad"
    );


const passwordInput =

    document.getElementById(
        "password"
    );


const confirmarPasswordInput =

    document.getElementById(
        "confirmarPassword"
    );


const botonVerPassword =

    document.getElementById(
        "verPassword"
    );


const mensajeRegistro =

    document.getElementById(
        "mensajeRegistro"
    );



/* =========================================
   MOSTRAR CONTRASEÑA
========================================= */

botonVerPassword
.addEventListener(

    "click",

    function() {


        const mostrar =

            passwordInput.type ===
            "password";


        passwordInput.type =

            mostrar

            ?

            "text"

            :

            "password";


        confirmarPasswordInput.type =

            mostrar

            ?

            "text"

            :

            "password";


        botonVerPassword.textContent =

            mostrar

            ?

            "🙈"

            :

            "👁️";

    }

);



/* =========================================
   REGISTRO
========================================= */

formRegistro
.addEventListener(

    "submit",

    function(event) {


        event.preventDefault();


        /* DATOS */

        const nombre =

            nombreInput
            .value
            .trim();


        const correo =

            correoInput
            .value
            .trim()
            .toLowerCase();


        const ciudad =

            ciudadInput
            .value
            .trim();


        const password =

            passwordInput
            .value;


        const confirmarPassword =

            confirmarPasswordInput
            .value;



        /* =================================
           VALIDACIONES
        ================================= */


        if (

            nombre === ""

            ||

            correo === ""

            ||

            ciudad === ""

            ||

            password === ""

            ||

            confirmarPassword === ""

        ) {

            mostrarMensaje(

                "❌ Debes completar todos los campos.",

                "error"

            );

            return;

        }



        /* CONTRASEÑA */

        if (

            password.length <
            4

        ) {

            mostrarMensaje(

                "❌ La contraseña debe tener mínimo 4 caracteres.",

                "error"

            );

            return;

        }



        /* CONTRASEÑAS IGUALES */

        if (

            password !==
            confirmarPassword

        ) {

            mostrarMensaje(

                "❌ Las contraseñas no coinciden.",

                "error"

            );

            return;

        }



        /* =================================
           REVISAR CUENTA EXISTENTE
        ================================= */

        const cuentaGuardada =

            localStorage.getItem(
                "cuentaEcoPuntos"
            );


        if (cuentaGuardada) {


            try {


                const cuentaExistente =

                    JSON.parse(
                        cuentaGuardada
                    );


                if (

                    cuentaExistente.correo ===
                    correo

                ) {

                    mostrarMensaje(

                        "⚠️ Ya existe una cuenta con ese correo.",

                        "error"

                    );

                    return;

                }


            } catch (error) {

                console.log(
                    "No se pudo leer la cuenta anterior."
                );

            }

        }



        /* =================================
           CREAR CUENTA
        ================================= */

        const nuevaCuenta = {


            nombre:
                nombre,


            correo:
                correo,


            ciudad:
                ciudad,


            password:
                password

        };



        /* =================================
           GUARDAR
        ================================= */

        localStorage.setItem(

            "cuentaEcoPuntos",

            JSON.stringify(
                nuevaCuenta
            )

        );



        /* =================================
           CREAR PROGRESO INICIAL
        ================================= */

        const progresoInicial = {


            puntos:
                0,


            reciclajes:
                0,


            co2:
                0,


            materiales: {


                plastico:
                    0,


                papel:
                    0,


                carton:
                    0,


                vidrio:
                    0,


                lata:
                    0

            },


            retosReclamados:
                [],


            modoOscuro:
                false

        };


        localStorage.setItem(

            "ecoPuntosProgreso",

            JSON.stringify(
                progresoInicial
            )

        );



        /* QUITAR SESIÓN ANTERIOR */

        localStorage.removeItem(
            "sesionEcoPuntos"
        );



        /* =================================
           MENSAJE
        ================================= */

        mostrarMensaje(

            "✅ Cuenta creada correctamente. Ahora inicia sesión.",

            "correcto"

        );


        formRegistro.reset();



        /* =================================
           IR AL LOGIN
        ================================= */

        setTimeout(

            function() {

                window.location.href =
                    "login.html";

            },

            1000

        );

    }

);



/* =========================================
   MOSTRAR MENSAJES
========================================= */

function mostrarMensaje(

    texto,

    tipo

) {


    mensajeRegistro.textContent =
        texto;


    mensajeRegistro.className =

        "mensaje "

        +

        tipo;

}