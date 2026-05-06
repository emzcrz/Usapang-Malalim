const categories = [
  {
    id: "puso",
    label: "Puso ❤️",
    color: "#ef4444",
    defaultSelected: true,
    questions: [
"Kailan mo huling naramdaman na tunay kang masaya?",
"Ano ang isang bagay na madaling makapagpasaya ng puso mo?",
"Sino ang taong kahit matagal mo nang hindi nakakausap, mahalaga pa rin sa iyo?",
"Ano ang isang alaala na gusto mong balikan kahit sandali lang?",
"Ano ang pinakamahirap mong natutunan tungkol sa pagmamahal?",
"Kailan mo naramdaman na talagang pinili ka ng isang tao?",
"Ano ang isang bagay na sana mas nasasabi mo sa mga mahal mo?",
"Ano ang klase ng pagmamahal na hinahanap mo ngayon?",
"Ano ang pinakamalaking takot mo pagdating sa relasyon o pagkakaibigan?",
"Ano ang isang bagay na mabilis makapagpagaan ng loob mo?",
"Sino ang taong pinakamadaling lapitan kapag mabigat ang pakiramdam mo?",
"Ano ang isang “thank you” na gusto mong sabihin pero hindi mo pa nasasabi?",
"Ano ang isang simpleng kilos na sobrang naa-appreciate mo?",
"Kailan mo unang naramdaman na mahalaga ka?",
"Ano ang pinakamagandang alaala mo kasama ang pamilya mo?",
"Ano ang isang bagay na hirap kang ipakita sa ibang tao?",
"Ano ang klase ng kaibigan na gusto mong maging para sa iba?",
"Ano ang pinaka-nakakapagpalambot ng puso mo?",
"Ano ang isang bagay na gusto mong patawarin sa sarili mo?",
"Ano ang pinakamahirap i-let go para sa’yo?",
"Kailan mo naramdaman na talagang may nakinig sa’yo?",
"Ano ang isang bagay na nagpapaiyak sa’yo kahit tahimik lang?",
"Ano ang pinakamahalagang katangian ng isang tao para sa’yo?",
"Ano ang isang relasyon na malaki ang nagturo sa’yo?",
"Ano ang isang alaala na gusto mong hindi mawala?",
"Kailan mo pinaka naramdaman ang pag-aalaga ng ibang tao?",
"Ano ang pinakamahirap sabihin: “mahal kita,” “salamat,” o “patawad”? Bakit?",
"Ano ang isang bagay na gusto mong maranasan ulit sa unang pagkakataon?",
"Ano ang isang bagay na hindi mo kayang gawin sa taong mahal mo?",
"Ano ang klase ng pagmamahal na tingin mo ay deserve mo?",
"Ano ang isang bagay na gusto mong marinig kapag pagod ka na?",
"Ano ang pinaka masakit na realization mo tungkol sa tao?",
"Ano ang pinakamahalagang lesson na natutunan mo sa heartbreak?",
"Kailan mo naramdaman na kailangan mo munang mahalin ang sarili mo?",
"Ano ang isang bagay na lagi mong pinapahalagahan sa relasyon?",
"Ano ang isang ugali mo na tingin mong galing sa paraan ng pagpapalaki sa’yo?",
"Ano ang pinakamalaking sakripisyong ginawa mo para sa iba?",
"Ano ang isang bagay na gusto mong mas maintindihan ng mga tao tungkol sa’yo?",
"Kailan mo huling sinabi sa sarili mo na proud ka sa sarili mo?",
"Ano ang isang bagay na gusto mong gawin para sa taong mahal mo balang araw?",
"Ano ang pinaka masayang sorpresa na natanggap mo?",
"Ano ang klase ng tao na gusto mong makasama habang tumatanda ka?",
"Ano ang isang bagay na gusto mong maranasan kasama ang mga mahal mo?",
"Ano ang isang takot mo na bihira mong sabihin?",
"Ano ang isang alaala na agad nagpapangiti sa’yo?",
"Sino ang taong gusto mong yakapin ngayon kung pwede?",
"Ano ang isang bagay na nagpapagaan ng puso mo kahit pagod ka?",
"Ano ang pinaka mahalagang bagay na natutunan mo tungkol sa tiwala?",
"Ano ang ibig sabihin ng “home” para sa’yo?",
"Ano ang isang bagay na gusto mong maramdaman nang mas madalas sa buhay?"
    ]
  },
  {
    id: "isip",
    label: "Isip 🧠",
    color: "#7c3aed",
    defaultSelected: true,
    questions: [
"Ano ang isang paniniwala mo noon na iba na ngayon?",
"Ano ang bagay na madalas mong iniisip bago matulog?",
"Kung walang huhusga sa’yo, ano talaga ang gusto mong gawin sa buhay?",
"Ano ang pinakamahalagang aral na natutunan mo nitong mga nakaraang taon?",
"Kailan mo unang naramdaman na nagbabago ka bilang tao?",
"Ano ang isang bagay na gusto mong mas maintindihan tungkol sa sarili mo?",
"Ano ang isang takot na gusto mong malampasan?",
"Ano ang isang desisyon na malaki ang epekto sa buhay mo?",
"Ano ang bagay na gusto mong matutunang bitawan?",
"Ano ang klase ng buhay na tingin mo ay magbibigay sa’yo ng tunay na saya?",
"Ano ang isang bagay na madalas mong i-overthink?",
"Ano ang isang tanong tungkol sa buhay na gusto mong masagot?",
"Ano ang pinakamahirap tanggapin habang tumatanda?",
"Ano ang isang habit na gusto mong mabuo?",
"Ano ang isang bagay na gusto mong matutunan ngayong taon?",
"Ano ang isang advice na hindi mo makalimutan?",
"Ano ang isang pagkakamali na malaki ang itinuro sa’yo?",
"Ano ang isang bagay na gusto mong gawin pero lagi mong ipinagpapaliban?",
"Ano ang isang bagay na gusto mong baguhin sa pag-iisip mo?",
"Ano ang pinakamahirap na desisyong ginawa mo?",
"Ano ang isang bagay na dati mong kinatatakutan pero okay ka na ngayon?",
"Ano ang pinakamalaking pressure na nararamdaman mo?",
"Ano ang isang bagay na gusto mong ma-achieve bago matapos ang taon?",
"Ano ang isang lesson na paulit-ulit itinuturo sa’yo ng buhay?",
"Ano ang isang bagay na gusto mong mas pagtuunan ng oras?",
"Ano ang isang pangarap mo na hindi mo pa sinusuko?",
"Ano ang isang bagay na gusto mong masabi sa younger self mo?",
"Ano ang isang bagay na gusto mong matutunan mula sa ibang tao?",
"Ano ang pinakamahalagang bagay na natutunan mo sa failure?",
"Ano ang isang bagay na nagpapalakas ng loob mo kapag nagdududa ka?",
"Ano ang isang bagay na gusto mong mas maintindihan tungkol sa buhay?",
"Ano ang isang takot na sa tingin mo ay humahadlang sa’yo?",
"Ano ang isang bagay na gusto mong gawin kung alam mong hindi ka mabibigo?",
"Ano ang ibig sabihin ng “success” para sa’yo ngayon?",
"Ano ang isang bagay na nagbago sa pananaw mo sa buhay?",
"Ano ang isang bagay na gusto mong i-prioritize ngayon?",
"Ano ang pinakamahirap na katotohanang natanggap mo?",
"Ano ang isang bagay na gusto mong mas pagbutihin sa sarili mo?",
"Ano ang isang bagay na gusto mong matutunang sabihin na “hindi”?",
"Ano ang isang bagay na gusto mong iwasan sa buhay mo?",
"Ano ang isang pangarap na tingin mo ay worth pursuing?",
"Ano ang isang bagay na gusto mong gawin nang mas madalas?",
"Ano ang isang bagay na gusto mong matutunang kontrolin?",
"Ano ang isang bagay na nagpapagaan ng isip mo?",
"Ano ang isang realization na hindi mo inaasahang matatanggap mo?",
"Ano ang pinakamahalagang bagay na gusto mong maalala ng future self mo?",
"Ano ang isang bagay na gusto mong paglaanan ng mas maraming panahon?",
"Ano ang isang bagay na gusto mong subukan kahit kinakabahan ka?",
"Ano ang isang bagay na tingin mong hindi sapat na pinag-uusapan?",
"Ano ang isang bagay na gusto mong maintindihan ng ibang tao tungkol sa paraan ng pag-iisip mo?"
    ]
  },
  {
    id: "kaluluwa",
    label: "Kaluluwa 🙏🏼",
    color: "#0f766e",
    defaultSelected: true,
    questions: [
"Kailan mo pinaka naramdaman ang kapayapaan?",
"Ano ang bagay na nagbibigay sa’yo ng pag-asa kahit mahirap ang buhay?",
"Ano ang isang karanasan na tahimik na nagbago sa’yo?",
"Sa anong mga sandali mo nararamdaman na “buhay” ka talaga?",
"Ano ang bagay na ginagawa mo para maalagaan ang sarili mo?",
"Ano ang gusto mong maalala ng mga tao tungkol sa’yo?",
"Ano ang isang bagay na gusto mong iwan bilang ambag mo sa mundo?",
"Kailan mo narealize na kailangan mo ring piliin ang sarili mo?",
"Ano ang pinakamahalagang bagay sa buhay para sa’yo ngayon?",
"Ano ang gusto mong maramdaman araw-araw, higit pa sa tagumpay o pera?",
"Ano ang isang lugar na nagbibigay sa’yo ng katahimikan?",
"Ano ang isang bagay na nagpapagaan ng loob mo kapag mabigat ang araw?",
"Ano ang isang simpleng gawain na nagpapasaya sa kaluluwa mo?",
"Ano ang isang bagay na nagpaparamdam sa’yo na connected ka sa buhay?",
"Kailan mo huling naramdaman na okay lang huminto muna?",
"Ano ang isang bagay na gusto mong mas maranasan sa buhay?",
"Ano ang isang bagay na nagpapalakas ng pananampalataya mo sa tao?",
"Ano ang isang bagay na gusto mong patawarin para magkaroon ng kapayapaan?",
"Ano ang isang moment na nagparamdam sa’yo na may dahilan ang lahat?",
"Ano ang isang bagay na gusto mong maalala kapag mahirap ang buhay?",
"Ano ang isang bagay na gusto mong gawin nang mas mabagal at mas may pagdamdam?",
"Ano ang isang bagay na gusto mong alisin sa puso at isip mo para gumaan ka?",
"Ano ang isang bagay na nagbibigay saysay sa araw mo?",
"Ano ang isang bagay na gusto mong maipasa sa susunod na henerasyon?",
"Ano ang isang bagay na gusto mong marinig mula sa sarili mo?",
"Ano ang isang realization na nagbigay sa’yo ng katahimikan?",
"Ano ang isang bagay na gusto mong mas pagtuunan bukod sa trabaho o pera?",
"Ano ang isang bagay na nagpaparamdam sa’yo na hindi ka nag-iisa?",
"Ano ang isang bagay na gusto mong maranasan kasama ang mga mahal mo bago tumanda?",
"Ano ang isang bagay na nagpapagaan ng pakiramdam mo kahit tahimik lang?",
"Ano ang ibig sabihin ng “masayang buhay” para sa’yo?",
"Ano ang isang bagay na gusto mong baguhin sa paraan ng pagtrato mo sa sarili mo?",
"Ano ang isang bagay na gusto mong matutunang tanggapin?",
"Ano ang isang bagay na nagbibigay lakas sa’yo kapag gusto mo nang sumuko?",
"Ano ang isang bagay na gusto mong maramdaman nang mas madalas?",
"Ano ang isang bagay na tahimik mong ipinagdarasal?",
"Ano ang isang bagay na gusto mong pakawalan para mas gumaan ang buhay mo?",
"Ano ang isang simpleng bagay na nagbibigay sa’yo ng tunay na saya?",
"Ano ang isang bagay na gusto mong maalala ng mga tao kapag naiisip ka nila?",
"Ano ang isang bagay na nagpaparamdam sa’yo na may direksyon ang buhay mo?",
"Ano ang isang bagay na gusto mong gawin para sa sarili mo ngayong taon?",
"Ano ang isang bagay na nagpapasalamat ka kahit maliit lang?",
"Ano ang isang bagay na gusto mong pagtuunan ng puso at oras?",
"Ano ang isang bagay na gusto mong maramdaman sa tahanan mo?",
"Ano ang isang bagay na gusto mong sabihin sa sarili mo kapag nahihirapan ka?",
"Ano ang isang bagay na nagbibigay kulay sa buhay mo?",
"Ano ang isang bagay na gusto mong maranasan bago ka tumanda?",
"Ano ang isang bagay na gusto mong mas pahalagahan habang may oras pa?",
"Ano ang isang bagay na gusto mong dalhin habang nagpapatuloy ka sa buhay?",
"Ano ang isang bagay na gusto mong iwanan para magkaroon ng mas payapang puso?"
    ]
  },
  {
    id: "kasiyahan",
    label: "Kasiyahan 🎉",
    color: "#eab308",
    defaultSelected: false,
    questions: [
"Anong pinaka-weird na pagkain combo na gusto mo?",
"Kung magiging hayop ka for one day, ano ka at bakit?",
"Anong maliit na bagay ang sobrang nakakairita para sa’yo?",
"Anong pinaka-random na talent mo?",
"Kung may background music ang buhay mo ngayon, anong kanta ito?",
"Anong pinaka-nakakatawang dahilan kung bakit ka napahiya?",
"Anong bagay ang ginagawa mo na feeling mo walang nakakaalam?",
"Kung pwede kang magkaroon ng useless superpower, ano iyon?",
"Anong pinaka-memorable mong sablay moment?",
"Anong food ang kaya mong kainin araw-araw nang hindi nagsasawa?",
"Anong pinaka-weird na dream na natandaan mo?",
"Kung magiging cartoon character ka, sino ka?",
"Anong bagay ang automatic nagpapatawa sa’yo?",
"Anong pinaka-baduy pero gusto mo pa rin?",
"Anong bagay ang ginagawa mo kapag walang nakakakita?",
"Kung pwede kang mabuhay sa isang movie universe, saan?",
"Anong pinaka-random na purchase na hindi mo pinagsisihan?",
"Anong pinaka-funny na misunderstanding na naranasan mo?",
"Kung may warning label ka, ano ang sasabihin nito?",
"Anong bagay ang sobrang dali mong ma-distract?",
"Kung may libre kang lifetime supply ng isang bagay, ano pipiliin mo?",
"Anong pinaka-hindi mo kayang seryosohin?",
"Anong pinaka-nakakatawang palusot na nagamit mo?",
"Kung pwede mong tanggalin ang isang chore forever, ano iyon?",
"Anong pinaka-random na compliment na natanggap mo?",
"Anong bagay ang ginagawa mo na pang-tita/pang-tito na?",
"Kung magiging famous ka, ano kaya dahilan?",
"Anong pinaka-weird na fear mo?",
"Anong bagay ang feeling mo overrated?",
"Kung gagawa ng pelikula tungkol sa buhay mo, anong genre ito?",
"Anong pinaka-nakakatawang autocorrect fail mo?",
"Anong bagay ang hindi mo ma-explain kung bakit gusto mo?",
"Kung magiging flavor ka ng ice cream, ano ka?",
"Anong pinaka-unnecessary na bagay na alam mo?",
"Anong bagay ang lagi mong nakakalimutan?",
"Kung may sarili kang holiday, paano ito cine-celebrate?",
"Anong pinaka-nakakatawang bagay na pinaniwalaan mo noong bata ka?",
"Kung pwede kang kumain kasama ang kahit sinong celebrity, sino?",
"Anong pinaka-weird na habit mo kapag mag-isa ka?",
"Anong bagay ang instant mood booster mo?",
"Kung magiging viral ka bukas, ano kaya dahilan?",
"Anong pinaka-mababaw na dahilan kung bakit ka nainis?",
"Anong fictional character ang feeling mo kamukha mo ang ugali?",
"Kung pwede mong palitan ang pangalan mo for one day, ano pipiliin mo?",
"Anong pinaka-funny na bagay na nangyari sa school o work?",
"Kung may sarili kang catchphrase, ano ito?",
"Anong pinaka-random na bagay na kinatatakutan mo?",
"Kung pwede mong i-ban ang isang bagay sa mundo, ano iyon?",
"Anong pinaka-nakakatawang advice na natanggap mo?",
"Anong bagay ang sobrang simple pero nagpapasaya agad sa’yo?"
    ]
  }
];

const landingScreen = document.getElementById("landingScreen");
const gameScreen = document.getElementById("gameScreen");
const categoryGrid = document.getElementById("categoryGrid");
const categoryPanel = document.getElementById("categoryPanel");
const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const returnButton = document.getElementById("returnButton");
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

function returnToMenu() {
  gameScreen.classList.remove("active");
  landingScreen.classList.add("active");
}

function shakeCategoryPanel() {
  categoryPanel.classList.remove("shake");
  void categoryPanel.offsetWidth;
  categoryPanel.classList.add("shake");
}

renderCategoryOptions();

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", showQuestion);
returnButton.addEventListener("click", returnToMenu);