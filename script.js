const mirnaData = {
  mir15: {
    name: "hsa-miR-15a-5p",
    accession: "MIMAT0000068",
    description:
      "Зрелая микроРНК человека, изучаемая в качестве регулятора экспрессии гена BCL2."
  },

  mir16: {
    name: "hsa-miR-16-5p",
    accession: "MIMAT0000069",
    description:
      "Зрелая микроРНК человека, рассматриваемая в исследовании взаимодействия с геном BCL2."
  }
};

const selector = document.getElementById("mirnaSelect");

selector.addEventListener("change", function () {
  const selected = mirnaData[this.value];

  document.getElementById("mirnaName").textContent =
    selected.name;

  document.getElementById("mirnaAccession").textContent =
    "Идентификатор miRBase: " + selected.accession;

  document.getElementById("mirnaDescription").textContent =
    selected.description;
});

const biogenesisSteps = [
  {
    location: "ЯДРО КЛЕТКИ",
    molecule: "pri-miRNA",
    title: "1. Образование pri-miRNA",
    description:
      "Ген микроРНК транскрибируется, в результате чего образуется первичный транскрипт pri-miRNA, содержащий характерную шпилькообразную структуру.",
    enzyme: "РНК-полимераза II"
  },
  {
    location: "ЯДРО КЛЕТКИ",
    molecule: "pre-miRNA",
    title: "2. Процессинг Drosha",
    description:
      "Микропроцессорный комплекс Drosha–DGCR8 распознаёт pri-miRNA и вырезает из неё предшественник pre-miRNA.",
    enzyme: "Drosha + DGCR8"
  },
  {
    location: "ЯДРО → ЦИТОПЛАЗМА",
    molecule: "pre-miRNA",
    title: "3. Экспорт из ядра",
    description:
      "Предшественник pre-miRNA транспортируется из ядра в цитоплазму с участием Exportin-5 и Ran-GTP.",
    enzyme: "Exportin-5 + Ran-GTP"
  },
  {
    location: "ЦИТОПЛАЗМА",
    molecule: "miRNA duplex",
    title: "4. Процессинг Dicer",
    description:
      "Фермент Dicer расщепляет pre-miRNA, формируя короткий двухцепочечный дуплекс микроРНК.",
    enzyme: "Dicer"
  },
  {
    location: "ЦИТОПЛАЗМА",
    molecule: "miRNA + RISC",
    title: "5. Формирование комплекса RISC",
    description:
      "Одна цепь дуплекса становится ведущей и включается в комплекс с Argonaute. Комплекс RISC взаимодействует с мРНК-мишенью и может подавлять её трансляцию или способствовать её деградации.",
    enzyme: "Argonaute + RISC"
  }
];

let currentStep = 0;

function showBiogenesisStep() {
  const step = biogenesisSteps[currentStep];

  document.getElementById("cellLocation").textContent =
    step.location;

  document.getElementById("molecule").textContent =
    step.molecule;

  document.getElementById("stageTitle").textContent =
    step.title;

  document.getElementById("stageDescription").textContent =
    step.description;

  document.getElementById("enzymeName").textContent =
    step.enzyme;

  document.getElementById("stepNumber").textContent =
    currentStep + 1;

  document.getElementById("progressFill").style.width =
    ((currentStep + 1) / biogenesisSteps.length * 100) + "%";

  document.getElementById("prevStep").disabled =
    currentStep === 0;

  document.getElementById("nextStep").textContent =
    currentStep === biogenesisSteps.length - 1
      ? "Начать заново ↻"
      : "Следующий этап →";
}

document.getElementById("nextStep").addEventListener("click", function () {
  currentStep++;

  if (currentStep >= biogenesisSteps.length) {
    currentStep = 0;
  }

  showBiogenesisStep();
});

document.getElementById("prevStep").addEventListener("click", function () {
  if (currentStep > 0) {
    currentStep--;
    showBiogenesisStep();
  }
});

showBiogenesisStep();

const mechanismSteps = [
  {
    title: "Распознавание мишени",
    text: "Комплекс RISC с микроРНК направляется к мРНК-мишени. Важную роль в распознавании играет seed-регион микроРНК — обычно нуклеотиды 2–7 или 2–8 от её 5′-конца."
  },
  {
    title: "Связывание",
    text: "МикроРНК взаимодействует с комплементарным участком мРНК. У животных такое связывание часто является неполным, поэтому важно учитывать особенности конкретной пары микроРНК и мишени."
  },
  {
    title: "Регуляция экспрессии",
    text: "Связывание может приводить к подавлению трансляции и ускорению деградации мРНК. В результате снижается образование соответствующего белка."
  }
];

const mechanismButtons = document.querySelectorAll(".mechanism-button");

mechanismButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const step = Number(this.dataset.step);

    mechanismButtons.forEach(function(item) {
      item.classList.remove("active");
    });

    this.classList.add("active");

    document.getElementById("mechanismTitle").textContent =
      mechanismSteps[step].title;

    document.getElementById("mechanismText").textContent =
      mechanismSteps[step].text;
  });
});

const mirnaDatabase = [
  {
    name: "hsa-miR-15a-5p",
    accession: "MIMAT0000068",
    organism: "Homo sapiens",
    target: "BCL2",
    description:
      "Зрелая микроРНК человека, выбранная для изучения посттранскрипционной регуляции BCL2.",
    research:
      "В проекте рассматривается её взаимодействие с BCL2. Экспериментальные сведения и методы подтверждения будут отдельно проверены по miRTarBase и первичным публикациям."
  },
  {
    name: "hsa-miR-16-5p",
    accession: "MIMAT0000069",
    organism: "Homo sapiens",
    target: "BCL2",
    description:
      "Зрелая микроРНК человека, выбранная для сравнительного анализа регуляции BCL2.",
    research:
      "В проекте рассматривается её взаимодействие с BCL2. Экспериментальные сведения и методы подтверждения будут отдельно проверены по miRTarBase и первичным публикациям."
  }
];

const databaseGrid = document.getElementById("databaseGrid");
const mirnaSearch = document.getElementById("mirnaSearch");
const databaseCount = document.getElementById("databaseCount");

function renderMirnaDatabase(query = "") {
  const normalizedQuery = query.toLowerCase().trim();

  const filtered = mirnaDatabase.filter(function(item) {
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.accession.toLowerCase().includes(normalizedQuery) ||
      item.target.toLowerCase().includes(normalizedQuery)
    );
  });

  databaseCount.textContent =
    "Найдено: " + filtered.length + " микроРНК";

  if (filtered.length === 0) {
    databaseGrid.innerHTML =
      '<p class="database-empty">Ничего не найдено. Попробуйте другой запрос.</p>';
    return;
  }

  databaseGrid.innerHTML = filtered.map(function(item) {
    return `
      <article class="mirna-card">
        <p class="eyebrow">${item.organism}</p>
        <h3>${item.name}</h3>
        <p>${item.description}</p>

        <button type="button" class="database-details-button"
          data-accession="${item.accession}">
          Подробнее
        </button>

        <div class="mirna-details" id="details-${item.accession}">
          <p><strong>Accession:</strong> ${item.accession}</p>
          <p><strong>Исследуемая мишень:</strong> ${item.target}</p>
          <p>${item.research}</p>
        </div>
      </article>
    `;
  }).join("");
}

mirnaSearch.addEventListener("input", function() {
  renderMirnaDatabase(this.value);
});

databaseGrid.addEventListener("click", function(event) {
  const button = event.target.closest(".database-details-button");

  if (!button) return;

  const details = document.getElementById(
    "details-" + button.dataset.accession
  );

  details.classList.toggle("open");

  button.textContent = details.classList.contains("open")
    ? "Скрыть"
    : "Подробнее";
});

renderMirnaDatabase();

const glossaryTerms = [
  {
    ru: "МикроРНК",
    kz: "МикроРНҚ",
    en: "MicroRNA",
    definition: "Короткая некодирующая молекула РНК, участвующая в регуляции экспрессии генов преимущественно на посттранскрипционном уровне."
  },
  {
    ru: "Экспрессия генов",
    kz: "Ген экспрессиясы",
    en: "Gene expression",
    definition: "Процесс реализации генетической информации, приводящий к образованию функциональной РНК или белка."
  },
  {
    ru: "Апоптоз",
    kz: "Апоптоз",
    en: "Apoptosis",
    definition: "Регулируемый процесс программируемой клеточной гибели, обеспечивающий удаление ненужных или повреждённых клеток."
  },
  {
    ru: "Дезоксирибонуклеиновая кислота",
    kz: "Дезоксирибонуклеин қышқылы",
    en: "Deoxyribonucleic acid (DNA)",
    definition: "Молекула, хранящая и передающая наследственную генетическую информацию организма."
  },
  {
    ru: "Рибонуклеиновая кислота",
    kz: "Рибонуклеин қышқылы",
    en: "Ribonucleic acid (RNA)",
    definition: "Нуклеиновая кислота, участвующая в реализации генетической информации и регуляции клеточных процессов."
  },
  {
    ru: "Матричная РНК",
    kz: "Ақпараттық РНҚ",
    en: "Messenger RNA (mRNA)",
    definition: "Молекула РНК, которая переносит информацию от ДНК и служит матрицей для синтеза белка."
  },
  {
    ru: "Транскрипция",
    kz: "Транскрипция",
    en: "Transcription",
    definition: "Процесс синтеза РНК на матрице ДНК."
  },
  {
    ru: "Трансляция",
    kz: "Трансляция",
    en: "Translation",
    definition: "Процесс синтеза белка на рибосомах на основе последовательности матричной РНК."
  },
  {
    ru: "Посттранскрипционная регуляция",
    kz: "Посттранскрипциялық реттелу",
    en: "Post-transcriptional regulation",
    definition: "Регуляция экспрессии генов после образования РНК, включая изменение её стабильности и трансляции."
  },
  {
    ru: "Биогенез микроРНК",
    kz: "МикроРНҚ биогенезі",
    en: "MicroRNA biogenesis",
    definition: "Многоэтапный процесс образования зрелых микроРНК из первичных транскриптов."
  },
  {
    ru: "Первичная микроРНК",
    kz: "Бастапқы микроРНҚ",
    en: "Primary microRNA (pri-miRNA)",
    definition: "Первичный транскрипт микроРНК, образующийся в результате транскрипции соответствующего гена."
  },
  {
    ru: "Предшественник микроРНК",
    kz: "МикроРНҚ ізашары",
    en: "Precursor microRNA (pre-miRNA)",
    definition: "Короткая шпилечная молекула РНК, образующаяся после процессинга pri-miRNA."
  },
  {
    ru: "Комплекс RISC",
    kz: "RISC кешені",
    en: "RNA-induced silencing complex (RISC)",
    definition: "Молекулярный комплекс, содержащий белки Argonaute и направляемый малой РНК к целевой молекуле РНК."
  },
  {
    ru: "Фермент Dicer",
    kz: "Dicer ферменті",
    en: "Dicer enzyme",
    definition: "РНК-эндонуклеаза, расщепляющая предшественники микроРНК с образованием коротких РНК-дуплексов."
  },
  {
    ru: "Фермент Drosha",
    kz: "Drosha ферменті",
    en: "Drosha enzyme",
    definition: "Ядерная РНК-эндонуклеаза, участвующая в процессинге первичных транскриптов микроРНК."
  },
  {
    ru: "Белок Argonaute",
    kz: "Argonaute ақуызы",
    en: "Argonaute protein",
    definition: "Белок, входящий в состав комплекса RISC и участвующий в распознавании целевой РНК."
  },
  {
    ru: "Ген-мишень",
    kz: "Нысана ген",
    en: "Target gene",
    definition: "Ген, экспрессия которого может регулироваться определённой молекулой или регуляторным механизмом."
  },
  {
    ru: "Белок BCL-2",
    kz: "BCL-2 ақуызы",
    en: "BCL-2 protein",
    definition: "Антиапоптотический белок, который препятствует запуску митохондриального пути программируемой клеточной гибели."
  },
  {
    ru: "Регуляция экспрессии генов",
    kz: "Ген экспрессиясының реттелуі",
    en: "Regulation of gene expression",
    definition: "Совокупность механизмов, контролирующих время, интенсивность и характер реализации генетической информации."
  },
  {
    ru: "Нуклеотид",
    kz: "Нуклеотид",
    en: "Nucleotide",
    definition: "Мономер нуклеиновых кислот, состоящий из азотистого основания, сахара и фосфатной группы."
  }
];
const glossaryList = document.getElementById("glossaryList");
const glossarySearch = document.getElementById("glossarySearch");
const glossaryCount = document.getElementById("glossaryCount");

function renderGlossary(query = "") {

  const searchText = query.toLowerCase().trim();

  const filteredTerms = glossaryTerms.filter(function(item) {
    return (
      item.ru.toLowerCase().includes(searchText) ||
      item.kz.toLowerCase().includes(searchText) ||
      item.en.toLowerCase().includes(searchText)
    );
  });

  const visibleTerms = searchText
    ? filteredTerms
    : filteredTerms.slice(0, 3);

  glossaryCount.textContent = searchText
    ? "Найдено терминов: " + filteredTerms.length
    : "Показано 3 из " + glossaryTerms.length + " терминов";

  if (filteredTerms.length === 0) {
    glossaryList.innerHTML =
      '<p class="glossary-empty">Термин не найден. Попробуйте другой запрос.</p>';
    return;
  }

  glossaryList.innerHTML = visibleTerms.map(function(item) {
    return `
      <article class="glossary-item">
        <h3>${item.en}</h3>

        <div class="glossary-language">
          <strong>Русский:</strong> ${item.ru}
        </div>

        <div class="glossary-language">
          <strong>Қазақша:</strong> ${item.kz}
        </div>

        <div class="glossary-language">
          <strong>English:</strong> ${item.en}
        </div>

        <div class="glossary-definition">
          <strong>Дефиниция:</strong>
          <p>${item.definition}</p>
        </div>
      </article>
    `;
  }).join("");

}

glossarySearch.addEventListener("input", function() {
  renderGlossary(this.value);
});

renderGlossary();

const quizQuestions = [
  {
    question: "Что такое микроРНК?",
    answers: [
      "Белок, участвующий в апоптозе",
      "Короткая некодирующая молекула РНК",
      "Участок ДНК, кодирующий белок",
      "Фермент репликации"
    ],
    correct: 1,
    explanation: "МикроРНК — короткая некодирующая РНК, участвующая в регуляции экспрессии генов."
  },
  {
    question: "Какую основную функцию выполняет микроРНК?",
    answers: [
      "Удвоение ДНК",
      "Синтез АТФ",
      "Посттранскрипционная регуляция экспрессии генов",
      "Образование рибосом"
    ],
    correct: 2,
    explanation: "МикроРНК регулируют экспрессию генов, взаимодействуя с целевой мРНК."
  },
  {
    question: "Какой фермент участвует в первичном процессинге pri-miRNA в ядре?",
    answers: [
      "Dicer",
      "Drosha",
      "DNA-полимераза",
      "Лигаза"
    ],
    correct: 1,
    explanation: "Drosha в комплексе с DGCR8 расщепляет pri-miRNA с образованием pre-miRNA."
  },
  {
    question: "Какую функцию выполняет Dicer?",
    answers: [
      "Расщепляет pre-miRNA с образованием РНК-дуплекса",
      "Синтезирует ДНК",
      "Разрушает белок BCL-2",
      "Запускает транскрипцию"
    ],
    correct: 0,
    explanation: "Dicer — РНК-эндонуклеаза, участвующая в образовании короткого дуплекса микроРНК."
  },
  {
    question: "Какой белок входит в состав комплекса RISC и связывает микроРНК?",
    answers: [
      "Гемоглобин",
      "Коллаген",
      "Argonaute",
      "Альбумин"
    ],
    correct: 2,
    explanation: "Белки Argonaute являются центральными компонентами комплекса RISC."
  },
  {
    question: "Что представляет собой апоптоз?",
    answers: [
      "Деление клетки",
      "Программируемую клеточную гибель",
      "Синтез белка",
      "Удвоение хромосом"
    ],
    correct: 1,
    explanation: "Апоптоз — регулируемый процесс программируемой клеточной гибели."
  },
  {
    question: "Какую функцию выполняет белок BCL-2?",
    answers: [
      "Способствует репликации ДНК",
      "Усиливает транскрипцию",
      "Подавляет апоптоз",
      "Расщепляет микроРНК"
    ],
    correct: 2,
    explanation: "BCL-2 — антиапоптотический белок, препятствующий активации митохондриального пути апоптоза."
  },
  {
    question: "Что такое pri-miRNA?",
    answers: [
      "Первичный транскрипт микроРНК",
      "Зрелая мРНК",
      "Белок Argonaute",
      "Фрагмент ДНК"
    ],
    correct: 0,
    explanation: "pri-miRNA — первичный транскрипт, из которого в ходе процессинга образуется зрелая микроРНК."
  },
  {
    question: "Как микроРНК обычно взаимодействуют с мРНК у животных?",
    answers: [
      "Путём образования пептидной связи",
      "Через комплементарное связывание",
      "Путём синтеза новой ДНК",
      "Через образование липидной мембраны"
    ],
    correct: 1,
    explanation: "МикроРНК распознают целевые мРНК преимущественно благодаря комплементарному взаимодействию."
  },
  {
    question: "Какие процессы могут происходить после связывания микроРНК с целевой мРНК?",
    answers: [
      "Только репликация ДНК",
      "Только синтез АТФ",
      "Подавление трансляции и/или деградация мРНК",
      "Образование новых хромосом"
    ],
    correct: 2,
    explanation: "Связывание микроРНК с мРНК может приводить к подавлению трансляции и ускорению деградации мРНК."
  }
];

let currentQuizQuestion = 0;
let quizCorrectAnswers = 0;
let quizAnswered = false;

const quizQuestionElement = document.getElementById("quizQuestion");
const quizAnswersElement = document.getElementById("quizAnswers");
const quizProgressElement = document.getElementById("quizProgress");
const quizScoreElement = document.getElementById("quizScore");
const quizProgressFill = document.getElementById("quizProgressFill");
const quizFeedback = document.getElementById("quizFeedback");
const quizNextButton = document.getElementById("quizNext");
const quizResult = document.getElementById("quizResult");

function renderQuizQuestion() {
  const question = quizQuestions[currentQuizQuestion];

  quizAnswered = false;

  quizQuestionElement.textContent = question.question;
  quizProgressElement.textContent =
    "Вопрос " + (currentQuizQuestion + 1) +
    " из " + quizQuestions.length;

  quizScoreElement.textContent =
    "Баллы: " + quizCorrectAnswers;

  quizProgressFill.style.width =
    ((currentQuizQuestion + 1) / quizQuestions.length * 100) + "%";

  quizFeedback.textContent = "";
  quizNextButton.disabled = true;
  quizNextButton.textContent =
    currentQuizQuestion === quizQuestions.length - 1
      ? "Посмотреть результат"
      : "Следующий вопрос";

  quizAnswersElement.innerHTML = question.answers.map(function(answer, index) {
    return `
      <button class="quiz-answer" type="button" data-answer="${index}">
        ${String.fromCharCode(65 + index)}. ${answer}
      </button>
    `;
  }).join("");
}

quizAnswersElement.addEventListener("click", function(event) {
  const button = event.target.closest(".quiz-answer");

  if (!button || quizAnswered) return;

  quizAnswered = true;

  const selectedAnswer = Number(button.dataset.answer);
  const question = quizQuestions[currentQuizQuestion];

  if (selectedAnswer === question.correct) {
    quizCorrectAnswers++;
    quizFeedback.textContent = "Правильно! " + question.explanation;
  } else {
    quizFeedback.textContent =
      "Неправильно. Правильный ответ: " +
      question.answers[question.correct] +
      ". " + question.explanation;
  }

  const answerButtons =
    quizAnswersElement.querySelectorAll(".quiz-answer");

  answerButtons.forEach(function(answerButton, index) {
    answerButton.disabled = true;

    if (index === question.correct) {
      answerButton.classList.add("correct");
    } else if (index === selectedAnswer) {
      answerButton.classList.add("incorrect");
    }
  });

  quizScoreElement.textContent =
    "Баллы: " + quizCorrectAnswers;

  quizNextButton.disabled = false;
});

quizNextButton.addEventListener("click", function() {
  if (!quizAnswered) return;

  if (currentQuizQuestion < quizQuestions.length - 1) {
    currentQuizQuestion++;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  quizQuestionElement.style.display = "none";
  quizAnswersElement.style.display = "none";
  quizFeedback.style.display = "none";
  quizNextButton.style.display = "none";

  const percentage =
    Math.round(quizCorrectAnswers / quizQuestions.length * 100);

  let message = "";

  if (percentage === 100) {
    message = "Превосходно! Все ответы правильные.";
  } else if (percentage >= 70) {
    message = "Отличный результат! Вы хорошо знаете тему.";
  } else if (percentage >= 50) {
    message = "Неплохо! Есть темы, которые стоит повторить.";
  } else {
    message = "Рекомендуем повторить материал и пройти тест ещё раз.";
  }

  quizResult.style.display = "block";

  quizResult.innerHTML = `
    <h3>Ваш результат</h3>
    <p>${quizCorrectAnswers} из ${quizQuestions.length} правильных ответов</p>
    <p>${percentage}%</p>
    <p>${message}</p>
    <button type="button" id="quizRestart">Пройти снова</button>
  `;
}

quizResult.addEventListener("click", function(event) {
  if (event.target.id !== "quizRestart") return;

  currentQuizQuestion = 0;
  quizCorrectAnswers = 0;

  quizQuestionElement.style.display = "block";
  quizAnswersElement.style.display = "grid";
  quizFeedback.style.display = "block";
  quizNextButton.style.display = "inline-block";

  quizResult.style.display = "none";

  renderQuizQuestion();
});

renderQuizQuestion();

/* MOLECULAR UNIVERSE — 3D VIEWER */

window.addEventListener("load", async function () {
  const container = document.getElementById("molecule3D");

  if (!container || typeof $3Dmol === "undefined") {
    console.error("3Dmol.js не загрузилась.");
    return;
  }

  container.innerHTML = "";

  const viewer = $3Dmol.createViewer(container, {
    backgroundColor: "#090711"
  });

  window.molecularViewer = viewer;

  try {
    // ЗАГРУЗКА ЭКСПЕРИМЕНТАЛЬНОЙ СТРУКТУРЫ

    const response = await fetch(
      "https://files.rcsb.org/download/4W5Q.pdb"
    );

    if (!response.ok) {
      throw new Error("Ошибка загрузки структуры PDB.");
    }

    const pdbData = await response.text();

    viewer.addModel(pdbData, "pdb");

    // ФУНКЦИЯ ОТОБРАЖЕНИЯ ВСЕЙ СТРУКТУРЫ

    function showAllMolecules() {
      viewer.setStyle({}, {});

      viewer.setStyle(
        { chain: "A" },
        { cartoon: { color: "#9876c8" } }
      );

      viewer.setStyle(
  { chain: ["B", "D"] },
  { stick: { radius: 0.22, color: "#42D6C3" } }
);

      viewer.render();
    }

    // ФУНКЦИЯ ОТОБРАЖЕНИЯ ТОЛЬКО AGO2

    function showProteinOnly() {
      viewer.setStyle({}, {});

      viewer.setStyle(
        { chain: "A" },
        { cartoon: { color: "#9876c8" } }
      );

      viewer.render();
    }

    // ФУНКЦИЯ ОТОБРАЖЕНИЯ ТОЛЬКО РНК

    function showRNAOnly() {
      viewer.setStyle({}, {});

      viewer.setStyle(
  { chain: ["B", "D"] },
  { stick: { radius: 0.22, color: "#42D6C3" } }
);

      viewer.render();
    }

    // ПЕРВОЕ ОТОБРАЖЕНИЕ МОДЕЛИ

    showAllMolecules();
    viewer.zoomTo();
    viewer.render();

    // ПОДКЛЮЧЕНИЕ КНОПОК

    const showAllButton = document.getElementById("showAll");
    const showProteinButton = document.getElementById("showProtein");
    const showRNAButton = document.getElementById("showRNA");
    const resetButton = document.getElementById("resetMolecule");

    if (showAllButton) {
      showAllButton.addEventListener("click", function () {
        showAllMolecules();
      });
    }

    if (showProteinButton) {
      showProteinButton.addEventListener("click", function () {
        showProteinOnly();
      });
    }

    if (showRNAButton) {
      showRNAButton.addEventListener("click", function () {
        showRNAOnly();
      });
    }

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        showAllMolecules();
        viewer.zoomTo();
        viewer.render();
      });
    }

    console.log("3D Molecular Explorer успешно запущен.");

  } catch (error) {
    console.error("Ошибка загрузки 3D-модели:", error);

    container.innerHTML =
      '<p style="color:#bd8cff;text-align:center;padding:40px;">Не удалось загрузить 3D-модель.</p>';
  }
});