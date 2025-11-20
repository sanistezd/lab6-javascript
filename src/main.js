import readline from 'readline';
import { startCountdown } from './countdown.js';
import { startRPG } from './rpg.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log('\n=== ЛАБОРАТОРНА РОБОТА №6 ===');
    console.log('1. ⏱️  Зворотній відлік (Основне завдання)');
    console.log('2. ⚔️  RPG Битва (Додаткове завдання)');
    console.log('3. 🚪 Вихід');
    
    rl.question('Оберіть опцію (1-3): ', (choice) => {
        switch (choice) {
            case '1':
                startCountdown(rl);
                break;
            case '2':
                startRPG(rl);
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

console.log('🚀 Лабораторна робота №6');
showMenu();