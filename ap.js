/* =========================================================
   🌱 ECOPUNTOS
   app.js
========================================================= */


/* =========================================================
   CONFIGURACIÓN
========================================================= */

const KEYS = {
    account: "ecoPuntosCuentaV3",
    session: "ecoPuntosSesionV3",
    progress: "ecoPuntosProgresoV3"
};


const MATERIALS = {

    plastico: {
        name: "Plástico",
        points: 10,
        co2: 0.18
    },

    papel: {
        name: "Papel",
        points: 5,
        co2: 0.08
    },

    carton: {
        name: "Cartón",
        points: 8,
        co2: 0.12
    },

    vidrio: {
        name: "Vidrio",
        points: 12,
        co2: 0.16
    },

    lata: {
        name: "Lata",
        points: 10,
        co2: 0.20
    }

};


const DEFAULT_PROGRESS = {

    points: 0,

    recycled: 0,

    co2: 0,

    materials: {
        plastico: 0,
        papel: 0,
        carton: 0,
        vidrio: 0,
        lata: 0
    },

    claimedChallenges: [],

    dark: false

};


let account = null;

let progress = null;

let map = null;


/* =========================================================
   UTILIDADES
========================================================= */

function cloneObject(object) {

    return JSON.parse(
        JSON.stringify(object)
    );

}


function saveJSON(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}


function readJSON(key) {

    const value =
        localStorage.getItem(key);


    if (!value) {
        return null;
    }


    try {

        return JSON.parse(value);

    } catch (error) {

        console.error(
            "No se pudo leer:",
            key
        );

        return null;

    }

}


function getAccount() {

    return readJSON(
        KEYS.account
    );

}


function loadProgress() {

    const saved =
        readJSON(
            KEYS.progress
        );


    if (!saved) {

        return cloneObject(
            DEFAULT_PROGRESS
        );

    }


    return {

        ...cloneObject(
            DEFAULT_PROGRESS
        ),

        ...saved,

        materials: {

            ...DEFAULT_PROGRESS.materials,

            ...(saved.materials || {})

        },

        claimedChallenges:

            Array.isArray(
                saved.claimedChallenges
            )

            ?

            saved.claimedChallenges

            :

            []

    };

}


function saveProgress() {

    saveJSON(
        KEYS.progress,
        progress
    );

}


function showMessage(
    element,
    text,
    type
) {

    if (!element) {
        return;
    }


    element.textContent =
        text;


    element.className =
        "notice " + type;

}


/* =========================================================
   CONTRASEÑAS
========================================================= */

function setupPasswordButton(
    buttonId,
    inputIds
) {

    const button =
        document.getElementById(
            buttonId
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            const inputs =
                inputIds
                    .map(
                        function (id) {
                            return document.getElementById(id);
                        }
                    )
                    .filter(Boolean);


            if (inputs.length === 0) {
                return;
            }


            const show =
                inputs[0].type === "password";


            inputs.forEach(
                function (input) {

                    input.type =
                        show
                        ? "text"
                        : "password";

                }
            );


            button.textContent =
                show
                ? "🙈"
                : "👁️";

        }
    );

}


/* =========================================================
   REGISTRO
========================================================= */

function initRegister() {

    setupPasswordButton(
        "showRegisterPassword",
        [
            "regPassword",
            "regConfirmar"
        ]
    );


    const form =
        document.getElementById(
            "registerForm"
        );


    if (!form) {

        console.error(
            "No se encontró registerForm."
        );

        return;

    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const nombre =
                document
                    .getElementById(
                        "regNombre"
                    )
                    .value
                    .trim();


            const correo =
                document
                    .getElementById(
                        "regCorreo"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const ciudad =
                document
                    .getElementById(
                        "regCiudad"
                    )
                    .value
                    .trim();


            const password =
                document
                    .getElementById(
                        "regPassword"
                    )
                    .value;


            const confirmar =
                document
                    .getElementById(
                        "regConfirmar"
                    )
                    .value;


            const message =
                document.getElementById(
                    "registerMessage"
                );


            if (
                !nombre ||
                !correo ||
                !ciudad ||
                !password ||
                !confirmar
            ) {

                showMessage(
                    message,
                    "❌ Completa todos los campos.",
                    "error"
                );

                return;

            }


            if (password.length < 4) {

                showMessage(
                    message,
                    "❌ La contraseña debe tener mínimo 4 caracteres.",
                    "error"
                );

                return;

            }


            if (
                password !==
                confirmar
            ) {

                showMessage(
                    message,
                    "❌ Las contraseñas no coinciden.",
                    "error"
                );

                return;

            }


            const newAccount = {

                nombre: nombre,

                correo: correo,

                ciudad: ciudad,

                password: password

            };


            saveJSON(
                KEYS.account,
                newAccount
            );


            saveJSON(
                KEYS.progress,
                cloneObject(
                    DEFAULT_PROGRESS
                )
            );


            localStorage.removeItem(
                KEYS.session
            );


            showMessage(
                message,
                "✅ Cuenta creada correctamente. Abriendo el login...",
                "success"
            );


            setTimeout(
                function () {

                    window.location.href =
                        "login.html";

                },
                700
            );

        }
    );

}


/* =========================================================
   LOGIN
========================================================= */

function initLogin() {

    setupPasswordButton(
        "showLoginPassword",
        [
            "loginPassword"
        ]
    );


    const form =
        document.getElementById(
            "loginForm"
        );


    if (!form) {

        console.error(
            "No se encontró loginForm."
        );

        return;

    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const correo =
                document
                    .getElementById(
                        "loginCorreo"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById(
                        "loginPassword"
                    )
                    .value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            const savedAccount =
                getAccount();


            if (!savedAccount) {

                showMessage(
                    message,
                    "❌ Primero debes crear una cuenta.",
                    "error"
                );

                return;

            }


            if (
                correo !==
                savedAccount.correo
            ) {

                showMessage(
                    message,
                    "❌ El correo no coincide.",
                    "error"
                );

                return;

            }


            if (
                password !==
                savedAccount.password
            ) {

                showMessage(
                    message,
                    "❌ La contraseña es incorrecta.",
                    "error"
                );

                return;

            }


            localStorage.setItem(
                KEYS.session,
                savedAccount.correo
            );


            showMessage(
                message,
                "✅ Inicio de sesión correcto.",
                "success"
            );


            setTimeout(
                function () {

                    window.location.href =
                        "index.html";

                },
                500
            );

        }
    );

}


/* =========================================================
   COMPROBAR SESIÓN
========================================================= */

function validSession() {

    const savedAccount =
        getAccount();


    const savedSession =
        localStorage.getItem(
            KEYS.session
        );


    if (!savedAccount) {
        return false;
    }


    return (
        savedSession ===
        savedAccount.correo
    );

}


/* =========================================================
   INICIAR APLICACIÓN
========================================================= */

function initApp() {

    if (!validSession()) {

        window.location.href =
            "login.html";

        return;

    }


    account =
        getAccount();


    progress =
        loadProgress();


    setupLogout();

    setupDarkMode();

    setupPhoto();

    setupRecycle();

    setupChat();

    setupMap();

    renderApp();

}


/* =========================================================
   CERRAR SESIÓN
========================================================= */

function setupLogout() {

    const button =
        document.getElementById(
            "logoutButton"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                KEYS.session
            );


            window.location.href =
                "login.html";

        }
    );

}


/* =========================================================
   MODO OSCURO
========================================================= */

function setupDarkMode() {

    const button =
        document.getElementById(
            "darkButton"
        );


    applyDarkMode();


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            progress.dark =
                !progress.dark;


            saveProgress();

            applyDarkMode();

        }
    );

}


function applyDarkMode() {

    if (!progress) {
        return;
    }


    document.body.classList.toggle(
        "dark",
        progress.dark
    );


    const button =
        document.getElementById(
            "darkButton"
        );


    if (button) {

        button.textContent =
            progress.dark
                ? "☀️"
                : "🌙";

    }

}


/* =========================================================
   FOTO
========================================================= */

function setupPhoto() {

    const input =
        document.getElementById(
            "foto"
        );


    const preview =
        document.getElementById(
            "photoPreview"
        );


    if (
        !input ||
        !preview
    ) {
        return;
    }


    input.addEventListener(
        "change",
        function () {

            const file =
                input.files[0];


            if (!file) {
                return;
            }


            if (
                !file.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "Selecciona una imagen."
                );

                input.value = "";

                return;

            }


            const reader =
                new FileReader();


            reader.onload =
                function (event) {

                    preview.innerHTML = `

                        <img
                            src="${event.target.result}"
                            alt="Evidencia de reciclaje"
                        >

                    `;

                };


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =========================================================
   RECICLAJE
========================================================= */

function setupRecycle() {

    const form =
        document.getElementById(
            "recycleForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const material =
                document
                    .getElementById(
                        "material"
                    )
                    .value;


            const cantidad =
                Number(
                    document
                        .getElementById(
                            "cantidad"
                        )
                        .value
                );


            const message =
                document.getElementById(
                    "recycleMessage"
                );


            if (!MATERIALS[material]) {

                showMessage(
                    message,
                    "❌ Material no válido.",
                    "error"
                );

                return;

            }


            if (
                !Number.isInteger(
                    cantidad
                ) ||
                cantidad < 1 ||
                cantidad > 100
            ) {

                showMessage(
                    message,
                    "❌ La cantidad debe estar entre 1 y 100.",
                    "error"
                );

                return;

            }


            const materialInfo =
                MATERIALS[material];


            const earned =
                materialInfo.points *
                cantidad;


            progress.points +=
                earned;


            progress.recycled +=
                cantidad;


            progress.co2 +=
                materialInfo.co2 *
                cantidad;


            progress.materials[
                material
            ] += cantidad;


            saveProgress();


            renderApp();


            showMessage(
                message,
                "🎉 Ganaste +" +
                    earned +
                    " EcoPuntos.",
                "success"
            );


            form.reset();


            document.getElementById(
                "cantidad"
            ).value = 1;


            document.getElementById(
                "photoPreview"
            ).innerHTML = `

                <div>

                    <span>
                        📸
                    </span>

                    <p>
                        Aquí aparecerá tu fotografía.
                    </p>

                </div>

            `;

        }
    );

}


/* =========================================================
   NIVEL
========================================================= */

function getLevel() {

    if (
        progress.points >=
        1000
    ) {
        return "🏆 EcoMaster";
    }


    if (
        progress.points >=
        600
    ) {
        return "🌎 Guardián del Planeta";
    }


    if (
        progress.points >=
        300
    ) {
        return "🌳 Héroe Verde";
    }


    if (
        progress.points >=
        100
    ) {
        return "🌿 EcoAprendiz";
    }


    return "🌱 Reciclador Novato";

}


/* =========================================================
   PRÓXIMA RECOMPENSA
========================================================= */

function getNextReward() {

    if (
        progress.points <
        100
    ) {

        return (
            "Te faltan " +
            (
                100 -
                progress.points
            ) +
            " puntos para el Árbol virtual."
        );

    }


    if (
        progress.points <
        250
    ) {

        return (
            "Te faltan " +
            (
                250 -
                progress.points
            ) +
            " puntos para la botella reutilizable."
        );

    }


    if (
        progress.points <
        500
    ) {

        return (
            "Te faltan " +
            (
                500 -
                progress.points
            ) +
            " puntos para la camiseta ecológica."
        );

    }


    if (
        progress.points <
        1000
    ) {

        return (
            "Te faltan " +
            (
                1000 -
                progress.points
            ) +
            " puntos para EcoMaster."
        );

    }


    return "🏆 Has conseguido la recompensa máxima.";

}


/* =========================================================
   RETOS
========================================================= */

const CHALLENGES = [

    {
        id: "plastico5",

        icon: "🥤",

        name: "Reto de botellas",

        description:
            "Recicla 5 elementos de plástico.",

        goal: 5,

        reward: 50,

        getProgress:
            function () {

                return progress
                    .materials
                    .plastico;

            }
    },


    {
        id: "carton5",

        icon: "📦",

        name: "Maestro del cartón",

        description:
            "Recicla 5 elementos de cartón.",

        goal: 5,

        reward: 40,

        getProgress:
            function () {

                return progress
                    .materials
                    .carton;

            }
    },


    {
        id: "total15",

        icon: "🌱",

        name: "EcoConstancia",

        description:
            "Registra 15 objetos reciclados.",

        goal: 15,

        reward: 75,

        getProgress:
            function () {

                return progress.recycled;

            }
    }

];


function renderChallenges() {

    const container =
        document.getElementById(
            "challenges"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    CHALLENGES.forEach(
        function (challenge) {

            const current =
                Math.min(
                    challenge.getProgress(),
                    challenge.goal
                );


            const percent =
                Math.min(
                    current /
                    challenge.goal *
                    100,
                    100
                );


            const completed =
                current >=
                challenge.goal;


            const claimed =
                progress
                    .claimedChallenges
                    .includes(
                        challenge.id
                    );


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "card";


            card.innerHTML = `

                <div class="card-icon">
                    ${challenge.icon}
                </div>

                <h3>
                    ${challenge.name}
                </h3>

                <p>
                    ${challenge.description}
                </p>

                <div class="challenge-progress">

                    <small>
                        ${current}
                        de
                        ${challenge.goal}
                    </small>

                    <div class="challenge-track">

                        <div
                            class="challenge-fill"
                            style="width:${percent}%"
                        ></div>

                    </div>

                </div>

                <button
                    class="main-button challenge-button"
                    type="button"
                    ${
                        !completed ||
                        claimed
                            ? "disabled"
                            : ""
                    }
                >

                    ${
                        claimed
                            ? "✅ Reclamado"
                            :
                        completed
                            ? "Reclamar +" +
                              challenge.reward
                            :
                              "Aún no completado"
                    }

                </button>

            `;


            const button =
                card.querySelector(
                    "button"
                );


            if (
                completed &&
                !claimed
            ) {

                button.addEventListener(
                    "click",
                    function () {

                        claimChallenge(
                            challenge
                        );

                    }
                );

            }


            container.appendChild(
                card
            );

        }
    );

}


function claimChallenge(
    challenge
) {

    if (
        progress
            .claimedChallenges
            .includes(
                challenge.id
            )
    ) {
        return;
    }


    progress
        .claimedChallenges
        .push(
            challenge.id
        );


    progress.points +=
        challenge.reward;


    saveProgress();

    renderApp();


    alert(
        "🏆 Ganaste +" +
        challenge.reward +
        " EcoPuntos."
    );

}


/* =========================================================
   INSIGNIAS
========================================================= */

const BADGES = [

    {
        icon: "🌱",
        name: "Primer paso",
        condition:
            function () {
                return progress.recycled >= 1;
            }
    },

    {
        icon: "♻️",
        name: "Reciclador activo",
        condition:
            function () {
                return progress.recycled >= 10;
            }
    },

    {
        icon: "🌳",
        name: "Héroe del planeta",
        condition:
            function () {
                return progress.points >= 300;
            }
    },

    {
        icon: "🏆",
        name: "EcoMaster",
        condition:
            function () {
                return progress.points >= 1000;
            }
    }

];


function renderBadges() {

    const container =
        document.getElementById(
            "badges"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    let unlockedCount = 0;


    BADGES.forEach(
        function (badge) {

            const unlocked =
                badge.condition();


            if (unlocked) {
                unlockedCount++;
            }


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                unlocked
                    ? "badge"
                    : "badge locked";


            card.innerHTML = `

                <span>
                    ${badge.icon}
                </span>

                <h3>
                    ${badge.name}
                </h3>

                <p>
                    ${
                        unlocked
                            ? "✅ Desbloqueada"
                            : "🔒 Bloqueada"
                    }
                </p>

            `;


            container.appendChild(
                card
            );

        }
    );


    const count =
        document.getElementById(
            "badgesCount"
        );


    if (count) {

        count.textContent =
            unlockedCount;

    }

}


/* =========================================================
   RANKING
========================================================= */

function renderRanking() {

    const container =
        document.getElementById(
            "rankingList"
        );


    if (!container) {
        return;
    }


    const ranking = [

        {
            name: "Laura",
            points: 520
        },

        {
            name: "Andrés",
            points: 480
        },

        {
            name: "Camila",
            points: 430
        },

        {
            name: account.nombre,
            points: progress.points,
            current: true
        }

    ];


    ranking.sort(
        function (a, b) {

            return (
                b.points -
                a.points
            );

        }
    );


    const medals =
        [
            "🥇",
            "🥈",
            "🥉"
        ];


    container.innerHTML = "";


    ranking.forEach(
        function (person, index) {

            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "ranking-row";


            row.innerHTML = `

                <div class="ranking-position">

                    ${
                        medals[index] ||
                        (
                            index +
                            1
                        )
                    }

                </div>

                <div>

                    <strong>
                        ${person.name}
                        ${
                            person.current
                                ? " · Tú"
                                : ""
                        }
                    </strong>

                </div>

                <strong>
                    ${person.points} pts
                </strong>

            `;


            container.appendChild(
                row
            );

        }
    );

}


/* =========================================================
   ACTUALIZAR PANTALLA
========================================================= */

function renderApp() {

    if (
        !account ||
        !progress
    ) {
        return;
    }


    const firstName =
        account.nombre
            .split(/\s+/)[0];


    const heroName =
        document.getElementById(
            "heroName"
        );


    if (heroName) {

        heroName.textContent =
            firstName;

    }


    const profileName =
        document.getElementById(
            "profileName"
        );


    if (profileName) {

        profileName.textContent =
            account.nombre;

    }


    const profileCity =
        document.getElementById(
            "profileCity"
        );


    if (profileCity) {

        profileCity.textContent =
            account.ciudad;

    }


    const initials =
        account.nombre
            .split(/\s+/)
            .slice(0, 2)
            .map(
                function (word) {

                    return word
                        .charAt(0);

                }
            )
            .join("")
            .toUpperCase();


    const avatar =
        document.getElementById(
            "avatar"
        );


    if (avatar) {

        avatar.textContent =
            initials;

    }


    document.getElementById(
        "points"
    ).textContent =
        progress.points;


    document.getElementById(
        "recycled"
    ).textContent =
        progress.recycled;


    document.getElementById(
        "co2"
    ).textContent =
        progress.co2
            .toFixed(1) +
        " kg";


    document.getElementById(
        "level"
    ).textContent =
        getLevel();


    document.getElementById(
        "nextReward"
    ).textContent =
        getNextReward();


    const percent =
        Math.min(
            progress.points /
            1000 *
            100,
            100
        );


    document.getElementById(
        "progressBar"
    ).style.width =
        percent + "%";


    document.getElementById(
        "progressPercent"
    ).textContent =
        Math.round(
            percent
        ) + "%";


    document.getElementById(
        "communityRecycled"
    ).textContent =
        2840 +
        progress.recycled;


    document.getElementById(
        "communityCo2"
    ).textContent =
        (
            428 +
            progress.co2
        )
            .toFixed(1) +
        " kg";


    renderChallenges();

    renderBadges();

    renderRanking();

    applyDarkMode();

}


/* =========================================================
   ECOBOT
========================================================= */

function setupChat() {

    const form =
        document.getElementById(
            "chatForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const input =
                document.getElementById(
                    "chatInput"
                );


            const question =
                input.value.trim();


            if (!question) {
                return;
            }


            addChatMessage(
                question,
                "user"
            );


            input.value = "";


            setTimeout(
                function () {

                    addChatMessage(
                        botAnswer(
                            question
                        ),
                        "bot"
                    );

                },
                250
            );

        }
    );

}


function addChatMessage(
    text,
    type
) {

    const container =
        document.getElementById(
            "chatMessages"
        );


    if (!container) {
        return;
    }


    const message =
        document.createElement(
            "div"
        );


    message.className =
        type === "user"
            ? "chat-message user"
            : "chat-message bot";


    message.textContent =
        text;


    container.appendChild(
        message
    );


    container.scrollTop =
        container.scrollHeight;

}


function botAnswer(
    question
) {

    const text =
        question
            .toLowerCase();


    if (
        text.includes("plást") ||
        text.includes("botella")
    ) {

        return "🥤 Vacía y limpia los envases plásticos antes de reciclarlos.";

    }


    if (
        text.includes("papel")
    ) {

        return "📄 Mantén el papel limpio y seco.";

    }


    if (
        text.includes("cartón") ||
        text.includes("carton")
    ) {

        return "📦 Aplasta las cajas y mantén el cartón seco.";

    }


    if (
        text.includes("vidrio")
    ) {

        return "🍾 Vacía los recipientes y manipula el vidrio con cuidado.";

    }


    if (
        text.includes("lata") ||
        text.includes("metal")
    ) {

        return "🥫 Limpia las latas antes de separarlas.";

    }


    if (
        text.includes("pila") ||
        text.includes("bater")
    ) {

        return "🔋 Las pilas deben llevarse a puntos especiales de recolección.";

    }


    if (
        text.includes("hola")
    ) {

        return "👋 ¡Hola! Pregúntame sobre plástico, papel, cartón, vidrio, latas o pilas.";

    }


    return "🌱 Puedo ayudarte con plástico, papel, cartón, vidrio, latas y pilas.";

}


/* =========================================================
   MAPA
========================================================= */

function setupMap() {

    const mapElement =
        document.getElementById(
            "map"
        );


    if (!mapElement) {
        return;
    }


    if (
        typeof L ===
        "undefined"
    ) {

        mapElement.innerHTML = `

            <div class="map-error">

                No fue posible cargar el mapa.
                Comprueba tu conexión a Internet.

            </div>

        `;

        return;

    }


    map =
        L.map(
            "map"
        )
        .setView(
            [
                4.6486,
                -74.0837
            ],
            12
        );


    L.tileLayer(

        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        {
            maxZoom: 19,
            attribution:
                "&copy; OpenStreetMap"
        }

    ).addTo(map);


    const places = [

        {
            name:
                "♻️ Punto EcoPuntos Centro",
            coords:
                [
                    4.6486,
                    -74.0837
                ]
        },

        {
            name:
                "🌱 Estación Verde",
            coords:
                [
                    4.6667,
                    -74.0523
                ]
        },

        {
            name:
                "🌎 Punto Circular",
            coords:
                [
                    4.6238,
                    -74.1045
                ]
        }

    ];


    places.forEach(
        function (place) {

            L.marker(
                place.coords
            )
            .addTo(map)
            .bindPopup(
                place.name
            );

        }
    );


    const button =
        document.getElementById(
            "locationButton"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            if (
                !navigator.geolocation
            ) {

                alert(
                    "Tu navegador no permite utilizar la ubicación."
                );

                return;

            }


            navigator.geolocation.getCurrentPosition(

                function (position) {

                    const coords = [

                        position.coords.latitude,

                        position.coords.longitude

                    ];


                    map.setView(
                        coords,
                        15
                    );


                    L.marker(
                        coords
                    )
                    .addTo(map)
                    .bindPopup(
                        "📍 Estás aproximadamente aquí."
                    )
                    .openPopup();

                },

                function () {

                    alert(
                        "No fue posible obtener tu ubicación."
                    );

                }

            );

        }
    );

}


/* =========================================================
   DETECTAR PÁGINA
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const page =
            document.body.dataset.page;


        console.log(
            "EcoPuntos cargado:",
            page
        );


        if (
            page === "registro"
        ) {

            initRegister();

            return;

        }


        if (
            page === "login"
        ) {

            initLogin();

            return;

        }


        if (
            page === "app"
        ) {

            initApp();

        }

    }
);