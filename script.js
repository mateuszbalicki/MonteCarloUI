document.addEventListener('DOMContentLoaded', () => {

    const themeToggleBtn = document.getElementById('theme-toggle');
    
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggleBtn.innerText = '☀️ Motyw';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerText = '☀️ Motyw';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerText = '🌙 Motyw';
        }
    });

    const showMoreBtn = document.getElementById('show-more-btn');
    const moreHistoryTxt = document.getElementById('more-history');

    if (showMoreBtn && moreHistoryTxt) {
        showMoreBtn.addEventListener('click', () => {
            moreHistoryTxt.classList.toggle('hidden');
            if (moreHistoryTxt.classList.contains('hidden')) {
                showMoreBtn.innerText = 'Pokaż więcej historii';
            } else {
                showMoreBtn.innerText = 'Ukryj historię';
            }
        });
    }

    const ticketForm = document.getElementById('ticket-form');
    const ticketTypeSelect = document.getElementById('ticket-type');
    const priceDisplay = document.getElementById('price-display');

    if (ticketForm) {
        ticketTypeSelect.addEventListener('change', (e) => {
            let price = 0;
            switch(e.target.value) {
                case 'trybuny': price = 650; break;
                case 'muzeum': price = 35; break;
                case 'vip': price = 3500; break;
                default: price = 0;
            }
            priceDisplay.innerText = price;
        });

        ticketForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            const emailInput = document.getElementById('email').value;
            const selectValue = ticketTypeSelect.value;

            if (!emailInput.includes('@') || !emailInput.includes('.')) {
                alert('Błąd: Wprowadź poprawny adres e-mail zawierający znak @ oraz kropkę.');
                return;
            }

            if (selectValue === 'none') {
                alert('Błąd: Proszę wybrać rodzaj wejściówki.');
                return;
            }

            alert('Sukces! Wysłano zapytanie o rezerwację z adresu: ' + emailInput);
            ticketForm.reset(); 
            priceDisplay.innerText = 0; 
        });
    }
});