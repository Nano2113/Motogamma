const assert = require('assert');
const { getEligibleItems, getRandomWinner, getRandomVisualItem } = require('../script.js');

function testNoZeroChanceItemsInWheel() {
    const eligibleItems = getEligibleItems();
    assert.ok(eligibleItems.length > 0, 'Должны быть доступные призы');
    assert.ok(eligibleItems.every((item) => item.chance > 0), 'В рулетке не должно быть предметов с нулевым шансом');
}

function testWinnerIsAlwaysFromEligibleItems() {
    for (let i = 0; i < 50; i += 1) {
        const winner = getRandomWinner();
        assert.ok(winner.chance > 0, 'Победитель должен быть только из доступных призов');
    }
}

function testVisualItemIsAlwaysFromEligibleItems() {
    for (let i = 0; i < 50; i += 1) {
        const slotItem = getRandomVisualItem();
        assert.ok(slotItem.chance > 0, 'Визуальная карточка рулетки не должна содержать нулевой шанс');
    }
}

try {
    testNoZeroChanceItemsInWheel();
    testWinnerIsAlwaysFromEligibleItems();
    testVisualItemIsAlwaysFromEligibleItems();
    console.log('All logic tests passed');
} catch (error) {
    console.error(error.message);
    process.exit(1);
}
