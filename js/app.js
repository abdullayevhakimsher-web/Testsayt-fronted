document.addEventListener("DOMContentLoaded", () => {
    // Auth Check (Majburiy ro'yxatdan o'tish tekshiruvi)
    const userName = localStorage.getItem('quiz_user_name');
    if (!userName) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('user-display').innerText = `Foydalanuvchi: ${userName}`;

    // Yo'nalishlar ro'yxati
    const categories = [
        { id: 'dasturlash', name: 'Dasturlash' },
        { id: 'ingliz_tili', name: 'Ingliz Tili' },
        { id: 'rus_tili', name: 'Rus Tili' },
        { id: 'nemis_tili', name: 'Nemis Tili' },
        { id: 'turk_tili', name: 'Turk Tili' },
        { id: 'arab_tili', name: 'Arab Tili' },
        { id: 'kores_tili', name: 'Kores Tili' },
        { id: 'tarix', name: 'Tarix' }
    ];

    const container = document.getElementById('categories-container');
    
    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card animate-scale-in';
        card.innerText = cat.name;
        card.addEventListener('click', () => {
            localStorage.setItem('selected_category', cat.id);
            localStorage.setItem('selected_category_name', cat.name);
            window.location.href = 'test.html';
        });
        container.appendChild(card);
    });
});