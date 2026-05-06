const categories = [
  {
    id: "puso",
    label: "Puso ❤️",
    color: "#ef4444",
    defaultSelected: true,
    questions: [
      "Kailan mo huling naramdaman na tunay kang naintindihan?",
      "Ano ang isang bagay na gusto mong marinig mula sa taong mahalaga sa'yo?",
      "Ano ang pinaka-simpleng act of love na tumatama sa'yo?",
      "Saan ka mas nahihirapan: magmahal, magtiwala, o bumitaw? Bakit?",
      "Anong memory ang lagi mong binabalikan kapag kailangan mo ng comfort?",
      "Ano ang isang bagay na natutunan mo tungkol sa sarili mo dahil sa pagmamahal?",
      "Kailan mo masasabi na safe ang puso mo sa isang tao?",
      "Ano ang love language na gusto mong mas matanggap ngayon?"
    ]
  },
  {
    id: "isip",
    label: "Isip 🧠",
    color: "#7c3aed",
    defaultSelected: true,
    questions: [
      "Anong belief mo noon ang nagbago na ngayon?",
      "Ano ang tanong na madalas mong itanong sa sarili mo lately?",
      "Anong decision ang mas malinaw sa'yo ngayon kaysa dati?",
      "Kapag tahimik ang paligid, saan kadalasang napupunta ang isip mo?",
      "Ano ang isang bagay na gusto mong maintindihan ng future self mo?",
      "Ano ang topic na kaya mong pag-usapan nang ilang oras?",
      "Anong thought pattern ang gusto mong i-unlearn?",
      "Ano ang pinaka-importanteng lesson na natutunan mo this year?"
    ]
  },
  {
    id: "kaluluwa",
    label: "Kaluluwa 🙏🏼",
    color: "#0f766e",
    defaultSelected: true,
    questions: [
      "Saan ka kumukuha ng lakas kapag pagod na pagod ka na?",
      "Ano ang isang bagay na ipinagpapasalamat mo kahit mahirap ang season?",
      "Kailan mo huling naramdaman na payapa ka?",
      "Ano ang ibig sabihin sa'yo ng pagiging buo?",
      "Anong parte ng buhay mo ang gusto mong bigyan ng mas maraming grace?",
      "Ano ang prayer, wish, or hope na dala mo ngayon?",
      "Ano ang nagbibigay sa'yo ng purpose sa araw-araw?",
      "Ano ang gusto mong bitawan para gumaan ang loob mo?"
    ]
  },
  {
    id: "kasiyahan",
    label: "Kasiyahan 🎉",
    color: "#eab308",
    defaultSelected: false,
    questions: [
      "Ano ang maliit na bagay na mabilis magpasaya sa'yo?",
      "Anong kanta ang automatic nagpapaganda ng mood mo?",
      "Kung may free day ka bukas, paano mo siya gagawing masaya?",
      "Ano ang food na parang reward para sa'yo?",
      "Anong random memory ang nagpapatawa pa rin sa'yo?",
      "Sino ang taong pinakamadaling makahawa ng good vibes sa'yo?",
      "Ano ang hobby or activity na gusto mong balikan?",
      "Ano ang pinaka-fun na version mo?"
    ]
  }
];

const landingScreen = document.getElementById("landingScreen");
const gameScreen = document.getElementById("gameScreen");
const categoryGrid = document.getElementById("categoryGrid");
const categoryPanel = document.getElementById("categoryPanel");
const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const categoryPill = document.getElementById("categoryPill");
const questionCard = document.getElementById("questionCard");
const questionText = document.getElementById("questionText");

let currentQuestionKey = null;

function renderCategoryOptions() {
  categoryGrid.innerHTML = categories
    .map((category) => {
      return `
        <label class="category-option" style="--category-color: ${category.color}">
          <input
            type="checkbox"
            name="category"
            value="${category.id}"
            ${category.defaultSelected ? "checked" : ""}
          />
          <span>${category.label}</span>
        </label>
      `;
    })
    .join("");
}

function getSelectedCategories() {
  const selectedIds = Array.from(
    document.querySelectorAll('input[name="category"]:checked')
  ).map((input) => input.value);

  return categories.filter((category) => selectedIds.includes(category.id));
}

function getQuestionPool() {
  return getSelectedCategories().flatMap((category) => {
    return category.questions.map((question) => ({
      categoryId: category.id,
      categoryLabel: category.label,
      categoryColor: category.color,
      text: question,
      key: `${category.id}-${question}`
    }));
  });
}

function pickRandomQuestion() {
  const pool = getQuestionPool();

  if (pool.length === 0) {
    shakeCategoryPanel();
    return null;
  }

  if (pool.length === 1) {
    currentQuestionKey = pool[0].key;
    return pool[0];
  }

  let selected = pool[Math.floor(Math.random() * pool.length)];

  while (selected.key === currentQuestionKey) {
    selected = pool[Math.floor(Math.random() * pool.length)];
  }

  currentQuestionKey = selected.key;
  return selected;
}

function showQuestion() {
  const selectedQuestion = pickRandomQuestion();

  if (!selectedQuestion) return;

  categoryPill.textContent = selectedQuestion.categoryLabel;
  categoryPill.style.color = selectedQuestion.categoryColor;
  questionText.textContent = selectedQuestion.text;

  questionCard.classList.remove("fade-in");
  void questionCard.offsetWidth;
  questionCard.classList.add("fade-in");
}

function startGame() {
  const hasSelectedCategory = getSelectedCategories().length > 0;

  if (!hasSelectedCategory) {
    shakeCategoryPanel();
    return;
  }

  landingScreen.classList.remove("active");
  gameScreen.classList.add("active");

  showQuestion();
}

function shakeCategoryPanel() {
  categoryPanel.classList.remove("shake");
  void categoryPanel.offsetWidth;
  categoryPanel.classList.add("shake");
}

renderCategoryOptions();

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", showQuestion);