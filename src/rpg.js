export function startRPG(rl) {
    console.log('\n⚔️ === RPG БИТВА ===');
    
    const hero = { name: "🧙‍♂️ Герой", health: 100 };
    const monster = { name: "🐉 Монстр", health: 100 };
    let round = 1;
    
    function battle() {
        console.log(`\n--- Раунд ${round} ---`);
        console.log(`${hero.name}: ${hero.health} HP`);
        console.log(`${monster.name}: ${monster.health} HP`);
        
        // Хід героя
        const heroDamage = Math.floor(Math.random() * 16) + 5;
        monster.health -= heroDamage;
        console.log(`🎯 ${hero.name} вдарив на ${heroDamage} шкоди!`);
        
        if (checkWinner()) return;
        
        // Хід монстра
        const monsterDamage = Math.floor(Math.random() * 16) + 5;
        hero.health -= monsterDamage;
        console.log(`💥 ${monster.name} вдарив на ${monsterDamage} шкоди!`);
        
        if (checkWinner()) return;
        
        round++;
        setTimeout(() => battle(), 1500);
    }
    
    function checkWinner() {
        if (hero.health <= 0 && monster.health <= 0) {
            console.log('\n💀 Нічия! Обидва загинули...');
            returnToMenu();
            return true;
        } else if (hero.health <= 0) {
            console.log(`\n😵 ${monster.name} переміг!`);
            returnToMenu();
            return true;
        } else if (monster.health <= 0) {
            console.log(`\n🎉 ${hero.name} переміг!`);
            returnToMenu();
            return true;
        }
        return false;
    }
    
    function returnToMenu() {
        rl.question('\n🔄 Натисніть Enter для повернення...', () => {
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
                    import('./countdown.js').then(module => {
                        module.startCountdown(rl);
                    });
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
    
    battle();
}