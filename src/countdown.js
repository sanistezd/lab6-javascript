export function startCountdown(rl) {
    console.log('\n⏱️ === ЗВОРОТНІЙ ВІДЛІК ===');
    
    rl.question('Введіть кількість секунд: ', (input) => {
        const seconds = parseInt(input);
        
        if (isNaN(seconds) || seconds < 1) {
            console.log('❌ Введіть коректне число!');
            startCountdown(rl);
            return;
        }
        
        console.log(`\n🚀 Старт відліку з ${seconds} секунд...\n`);
        let current = seconds;
        
        const timer = setInterval(() => {
            if (current > 0) {
                console.log(`⏰ ${current}...`);
                current--;
            } else {
                clearInterval(timer);
                console.log('\n🎉 ПОЇХАЛИ! 🚀\n');
                returnToMenu();
            }
        }, 1000);
    });
    
    function returnToMenu() {
        rl.question('🔄 Натисніть Enter для повернення...', () => {
            showMenu();
        });
    }
    
    function showMenu() {
        console.log('\n=== ЛАБОРАТОРНА РОБОТА №6 ===');
        console.log('1. ⏱️  Зворотній відлік');
        console.log('2. ⚔️  RPG Битва');
        console.log('3. 🚪 Вихід');
        
        rl.question('Оберіть опцію (1-3): ', (choice) => {
            switch (choice) {
                case '1':
                    startCountdown(rl);
                    break;
                case '2':
                    import('./rpg.js').then(module => {
                        module.startRPG(rl);
                    });
                    break;
                case '3':
                    console.log('До побачення! 👋');
                    rl.close();
                    break;
                default:
                    console.log('❌ Неправильний вибір!');
                    showMenu();
                    break;
            }
        });
    }
}