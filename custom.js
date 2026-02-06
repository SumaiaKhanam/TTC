function updateDateTime() {
    const now = new Date();
    document.getElementById("datetime").innerHTML = now.toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime(); // run immediately



function toggleAnswer(index) {
    const answers = document.querySelectorAll('.answer');
    answers[index].style.display =
        answers[index].style.display === 'block' ? 'none' : 'block';
}