
const teachers = [
    ["Alex Alves", ["Sociologia"]],
    ["Anderson", ["Educação Digital", "Introdução a Banco de Dados (Não Relacional)"]],
    ["Andressa", ["Biologia"]],
    ["Denisson", ["Matemática"]],
    ["Elias", ["Rec. Aprend - Mat."]],
    ["Filipe Barbosa", ["Química"]],
    ["Geferson", ["Educação Física"]],
    ["Giordana", ["Língua Portuguesa"]],
    ["Gustavo Henrique", ["Filosofia"]],
    ["Heroiso", ["Fundamentos da Inteligência Artificial", "Projeto Integrador: Diagnóstico de Soluções"]],
    ["Joabbyson", ["Artes"]],
    ["Júlio César", ["Inglês"]],
    ["Karina", ["História", "Práticas Integradoras I"]],
    ["Laura", ["Produção Textual", "Práticas Integradoras II"]],
    ["Ryan", ["Introdução à Segurança de Dados"]],
    ["Samara", ["Rec. Aprend. - L.Port."]],
    ["Thiago Ferreira", ["Física"]],
    ["Thiago Lima", ["Geografia"]],
    ["Valdiêgo", ["Espanhol"]],
    ["Demohab", ["Práticas do Trabalho e Território"]]
];


// ATIVIDADES DE CADA PROFESSOR

const activities = {

    "Alex Alves": {
        "Sociologia": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Anderson": {
        "Educação Digital": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ],

        "Introdução a Banco de Dados (Não Relacional)": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Andressa": {
        "Biologia": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Denisson": {
        "Matemática": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Elias": {
        "Rec. Aprend - Mat.": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Filipe Barbosa": {
        "Química": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Geferson": {
        "Educação Física": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Giordana": {
        "Língua Portuguesa": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Gustavo Henrique": {
        "Filosofia": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Heroiso": {
        "Fundamentos da Inteligência Artificial": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ],

        "Projeto Integrador: Diagnóstico de Soluções": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Joabbyson": {
        "Artes": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Júlio César": {
        "Inglês": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Karina": {
        "História": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ],

        "Práticas Integradoras I": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Laura": {
        "Produção Textual": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ],

        "Práticas Integradoras II": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Ryan": {
        "Introdução à Segurança de Dados": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Samara": {
        "Rec. Aprend. - L.Port.": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Thiago Ferreira": {
        "Física": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Thiago Lima": {
        "Geografia": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Valdiêgo": {
        "Espanhol": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    },

    "Demohab": {
        "Práticas do Trabalho e Território": [
            "Atividades já passaram do seu limite de entrega, feliz final de ano letivo :p"
        ]
    }

};


// ELEMENTOS DO HTML

const teacherList = document.getElementById("teacherList");
const quickGrid = document.getElementById("quickGrid");

const homeView = document.getElementById("homeView");
const teacherView = document.getElementById("teacherView");


// CRIAR LISTA DE PROFESSORES

teachers.forEach(([name, subjects], index) => {

    const group = document.createElement("div");
    group.className = "teacher-group";

    const toggle = document.createElement("button");
    toggle.className = "folder-toggle";

    toggle.innerHTML = `
        <span class="folder-arrow">▶</span>
        <span class="folder-icon">📁</span>
        <span>${name}</span>
    `;

    const list = document.createElement("div");
    list.className = "subject-list";

    subjects.forEach(subject => {

        const item = document.createElement("button");
        item.className = "subject-link";
        item.textContent = subject;

        item.addEventListener("click", () => {
            openTeacher(index);
        });

        list.appendChild(item);

    });

    toggle.addEventListener("click", () => {
        group.classList.toggle("open");
        openTeacher(index);
    });

    group.appendChild(toggle);
    group.appendChild(list);

    teacherList.appendChild(group);


    // CARTÃO NA PÁGINA INICIAL

    const card = document.createElement("button");
    card.className = "quick-card";

    card.innerHTML = `
        <div class="mini-folder">📁</div>
        <strong>${name}</strong>
        <small>${subjects.length} matérias</small>
    `;

    card.addEventListener("click", () => {
        openTeacher(index);
    });

    quickGrid.appendChild(card);

});


// ABRIR PROFESSOR

function openTeacher(index) {

    const [name, subjects] = teachers[index];

    homeView.classList.add("hidden");
    teacherView.classList.remove("hidden");

    document.getElementById("breadcrumb").textContent =
        "Central de Atividades / " + name;

    document.getElementById("teacherName").textContent = name;

    document.getElementById("teacherMeta").textContent =
        subjects.length + " matérias disponíveis";

    const grid = document.getElementById("subjectGrid");

    grid.innerHTML = "";


    // CRIAR MATÉRIAS E SUAS ATIVIDADES

    subjects.forEach(subject => {

        const section = document.createElement("div");
        section.className = "subject-section";

        section.innerHTML = `
            <h2>MATÉRIAS — ${subject}</h2>

            <div class="activity-area">
                <h3>ATIVIDADES</h3>
                <div class="activity-list"></div>
            </div>
        `;

        const activityList = section.querySelector(".activity-list");

        const subjectActivities = activities[name]?.[subject] || [];

        if (subjectActivities.length === 0) {

            activityList.innerHTML =
                "<p>Nenhuma atividade cadastrada ainda.</p>";

        } else {

            subjectActivities.forEach(activity => {

                const item = document.createElement("p");
                item.textContent = "• " + activity;

                activityList.appendChild(item);

            });

        }

        grid.appendChild(section);

    });


    // ABRIR A PASTA CORRETA NA LATERAL

    document.querySelectorAll(".teacher-group").forEach((group, i) => {
        group.classList.toggle("open", i === index);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// VOLTAR PARA INÍCIO

function showHome() {

    teacherView.classList.add("hidden");
    homeView.classList.remove("hidden");

    document.getElementById("breadcrumb").textContent =
        "Central de Atividades / Início";

    document.querySelectorAll(".teacher-group").forEach(group => {
        group.classList.remove("open");
    });

}
