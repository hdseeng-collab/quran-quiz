// Show result
$("#submit-btn").click(function () {
  let score = 0;
  let total = quizData.length;

  // Check answers
  quizData.forEach((q, i) => {
    let selected = $(`input[name="q${i}"]:checked`).val();
    if (selected == q.answer) {
      score++;
    }
  });

  // Show result
  $("#result-box").removeClass("d-none");
  $("#result").text(`آپ کے ${score} جواب درست ہیں کل ${total} میں سے۔`);

  // Agar 5 sahi hon to alert dikhayein
  if (score === 5) {
    alert("🌟 Mubarak ho! Aapne 5 sahi jawab diye. Aapko 5 nekiyan mili ✨");
  }
});
$(document).ready(function () {
  // Sample quiz data
  const quizData = [
    {
      question: "قرآن مجید کی پہلی سورۃ کون سی ہے؟",
      options: ["سورۃ بقرۃ", "سورۃ فاتحہ", "سورۃ یٰسین", "سورۃ الناس"],
      answer: 1
    },
    {
      question: "قرآن مجید میں کل کتنی سورتیں ہیں؟",
      options: ["100", "114", "120", "99"],
      answer: 1
    },
    {
      question: "قرآن کس زبان میں نازل ہوا؟",
      options: ["فارسی", "عربی", "اردو", "عبرانی"],
      answer: 1
    },
    {
      question: "قرآن مجید کی سب سے لمبی سورۃ کون سی ہے؟",
      options: ["سورۃ آل عمران", "سورۃ بقرۃ", "سورۃ نساء", "سورۃ توبہ"],
      answer: 1
    },
    {
      question: "قرآن مجید کی سب سے چھوٹی سورۃ کون سی ہے؟",
      options: ["سورۃ اخلاص", "سورۃ کوثر", "سورۃ نصر", "سورۃ فلق"],
      answer: 1
    }
  ];

  // Load questions dynamically
  let quizContainer = $("#quiz-container");
  quizData.forEach((q, i) => {
    let qHtml = `
      <div class="card p-3 mb-3">
        <h5>${i + 1}. ${q.question}</h5>
        ${q.options.map((opt, idx) => `
          <div>
            <label>
              <input type="radio" name="q${i}" value="${idx}"> ${opt}
            </label>
          </div>
        `).join("")}
      </div>
    `;
    quizContainer.append(qHtml);
  });

  // Show result
  $("#submit-btn").click(function () {
    let score = 0;
    let total = quizData.length;

    // Check answers
    quizData.forEach((q, i) => {
      let selected = $(`input[name="q${i}"]:checked`).val();
      if (selected == q.answer) {
        score++;
      }
    });

    // Result box
    $("#result-box").removeClass("d-none");
    $("#result").text(`آپ کے ${score} جواب درست ہیں کل ${total} میں سے۔`);

    // Neki calculation = jitne sahi jawab utni nekiyan
    if (score > 0) {
      alert(`🌟 Mubarak ho! Aapne ${score} sahi jawab diye. 
آپ کو ${score} nekiyan mili ✨`);
    } else {
      alert("😢 Aapne koi sahi jawab nahi diya, agli dafa koshish kijiye!");
    }
  });
});
