const { sum } = require('../src/math');

describe('sum', () => {
    test('suma dos números positivos', () => {
        expect(sum(2, 3)).toBe(5);
    });

    test('suma números negativos', () => {
        expect(sum(-2, -3)).toBe(-5);
    });
});
