const CORRECT_PASSCODE = "1111";

function checkPasscode() {
    const input = document.getElementById('passcode-input').value;
    const errorMsg = document.getElementById('error-msg');

    if (input === CORRECT_PASSCODE) {
        document.getElementById('lock-screen').classList.add('hidden');
        document.getElementById('main-screen').classList.remove('hidden');
        
        // የደስታ ብናኝ ርጭት (Confetti Burst)
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
        });
    } else {
        errorMsg.innerText = "Wrong passcode! Try again ❤️";
    }
}

// Tap ሲደረግ ካርዱ እንዲከፈትና እንዲዘጋ የሚያደርግ
function toggleCard(cardElement) {
    // ሌሎቹ ተከፍተው ከሆነ እንዲዘጉ ያደርጋል (አንዱ ብቻ ክፍት እንዲሆን)
    const allCards = document.querySelectorAll('.interactive-card');
    allCards.forEach(c => {
        if (c !== cardElement) {
            c.classList.remove('open');
        }
    });

    // የተነካውን ካርድ ይከፍታል/ይዘጋል
    cardElement.classList.toggle('open');
}