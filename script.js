function answer() {
    let userAnswer = document.getElementById("enterit").value.trim().toLowerCase();
    let correctAnswer = ["past", "before"]
    let corrects = "It is the correct answer";
    let wrongs = "It is the wrong answer";

    if (correctAnswer.includes(userAnswer)) {
        alert(corrects);
    } else {
        alert(wrongs);
    }
}

document.getElementById("enterit").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        answer()
    }
})