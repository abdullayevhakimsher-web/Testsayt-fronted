document.addEventListener("DOMContentLoaded", () => {
    const name = localStorage.getItem('quiz_user_name');
    const score = localStorage.getItem('last_score') || 0;
    const catName = localStorage.getItem('selected_category_name') || "Noma'lum";

    if (!name) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('correct-count').innerText = score;

    const certSection = document.getElementById('certificate-section');

    // Agar foydalanuvchi barcha savollarga to'liq javob bergan bo'lsa, sertifikatni darhol ko'rsatamiz
    const totalQuestions = parseInt(localStorage.getItem('totalQuestions') || 0, 10);
    if (parseInt(score, 10) === totalQuestions && totalQuestions > 0) {
        certSection.classList.remove('hidden');
        document.getElementById('cert-user-name').innerText = name;
        document.getElementById('cert-category').innerText = catName;
        document.getElementById('cert-id').innerText = "#" + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('cert-date').innerText = new Date().toLocaleDateString();
        return;
    }

    // Aks holda, foydalanuvchi sertifikat olish uchun barcha savollarga to'liq javob berishi kerakligini ko'rsatamiz
    const waiting = document.createElement('div');
    waiting.innerText = 'Sertifikat olish uchun barcha savollarga to\'liq javob bering.';
    waiting.style.marginTop = '12px';
    document.querySelector('.result-box').appendChild(waiting);
});