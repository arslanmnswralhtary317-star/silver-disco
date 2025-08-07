window.onload = function() {
    const questions = [
        "هل تتخذ قراراتك بناءً على التفكير أكثر من الشعور؟",
        "هل تغضب بسهولة من المواقف؟",
        "هل تحب التخطيط قبل أي خطوة؟"
    ];

    let score = 0;
    let currentQuestion = 0;

    const questionEl = document.getElementById("question");
    const resultEl = document.getElementById("result");
    const quizEl = document.getElementById("quiz");

    function showQuestion() {
        questionEl.textContent = questions[currentQuestion];
    }

    window.answer = function(choice) {
        if (choice === "yes") score++;
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }

    function showResult() {
        quizEl.classList.add("hidden");
        resultEl.classList.remove("hidden");
        if (score >= 2) {
            resultEl.textContent = "أنت شخص منطقي 🔍";
        } else {
            resultEl.textContent = "أنت شخص عاطفي ❤️";
        }
    }

    showQuestion();
};