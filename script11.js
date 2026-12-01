$(document).ready(function () {
  const dictionary = [
    { word: "always", translations: ["завжди"] },
    { word: "never", translations: ["ніколи"] },
    { word: "sometimes", translations: ["іноді", "інколи"] },
    { word: "often", translations: ["часто"] },
    { word: "usually", translations: ["зазвичай"] },
    { word: "yesterday", translations: ["вчора", "учора"] },
    { word: "tomorrow", translations: ["завтра"] },
    { word: "knowledge", translations: ["знання"] },
    { word: "success", translations: ["успіх"] },
    { word: "freedom", translations: ["свобода"] }
  ];
  let shuffledWords = [];
  let currentIndex = 0;
  let userAnswers = []; 
  function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function initGame() {
    shuffledWords = shuffleArray(dictionary);
    currentIndex = 0;
    userAnswers = new Array(shuffledWords.length).fill(null);
    $("#correct-count").text("0");
    $("#wrong-count").text("0");
    $("#result-modal").addClass("hidden");
    renderCard();
  }
  function renderCard() {
    const currentItem = shuffledWords[currentIndex];
    const savedState = userAnswers[currentIndex];
    $("#word-text").text(currentItem.word);
    $("#step-counter").text(`${currentIndex + 1}/${shuffledWords.length}`);
    $("#error-msg").text("");
    $("#translation-input").removeClass("input-error");
    $("#prev-btn").prop("disabled", currentIndex === 0);
    $("#next-btn").prop("disabled", currentIndex === shuffledWords.length - 1);
    if (savedState !== null) {
      $("#translation-input").val(savedState.input).prop("disabled", true);
      $("#word-card")
        .removeClass("is-correct is-wrong")
        .addClass(savedState.isCorrect ? "is-correct" : "is-wrong");
    } else {
      $("#translation-input").val("").prop("disabled", false).focus();
      $("#word-card").removeClass("is-correct is-wrong");
    }
  }
  function updateStats() {
    const correct = userAnswers.filter(a => a && a.isCorrect).length;
    const wrong = userAnswers.filter(a => a && !a.isCorrect).length;
    $("#correct-count").text(correct);
    $("#wrong-count").text(wrong);
    return { correct, wrong };
  }
  function showFinalModal(correct, total) {
    const percent = Math.round((correct / total) * 100);
    let level = "";
    if (percent >= 90) {
      level = "Високий рівень ";
    } else if (percent >= 70) {
      level = "Достатній рівень";
    } else if (percent >= 40) {
      level = "Середній рівень ";
    } else {
      level = "Початковий рівень ";
    }
    $("#modal-score").text(`Вірних відповідей: ${correct} з ${total} (${percent}%)`);
    $("#modal-level").text(`Ваш рівень: ${level}`);
    $("#result-modal").removeClass("hidden").hide().fadeIn(250);
  }
  $("#word-card").on("click", function () {
    if (userAnswers[currentIndex] !== null) return;
    const rawInput = $("#translation-input").val();
    const cleanedInput = rawInput.trim().toLowerCase();
    if (cleanedInput === "") {
      $("#error-msg").text("Введіть переклад перед перевіркою!");
      $("#translation-input").addClass("input-error").focus();
      return;
    }
    $("#error-msg").text("");
    $("#translation-input").removeClass("input-error");
    const validTranslations = shuffledWords[currentIndex].translations;
    const isCorrect = validTranslations.includes(cleanedInput);
    userAnswers[currentIndex] = {
      input: rawInput.trim(),
      isCorrect: isCorrect
    };
    $(this).addClass(isCorrect ? "is-correct" : "is-wrong");
    $("#translation-input").prop("disabled", true);
    const stats = updateStats();
    const answeredCount = userAnswers.filter(a => a !== null).length;
    if (answeredCount === shuffledWords.length || currentIndex === shuffledWords.length - 1) {
      setTimeout(() => {
        showFinalModal(stats.correct, shuffledWords.length);
      }, 500);
    } else {
      setTimeout(() => {
        currentIndex++;
        renderCard();
      }, 700);
    }
  });
  $("#translation-input").on("keypress", function (e) {
    if (e.which === 13) {
      $("#word-card").trigger("click");
    }
  });
  $("#prev-btn").on("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
      renderCard();
    }
  });
  $("#next-btn").on("click", function () {
    if (currentIndex < shuffledWords.length - 1) {
      currentIndex++;
      renderCard();
    }
  });
  $("#restart-btn").on("click", function () {
    initGame();
  });
  initGame();
});