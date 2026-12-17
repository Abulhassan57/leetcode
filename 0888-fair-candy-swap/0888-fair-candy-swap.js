/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
var fairCandySwap = function(aliceSizes, bobSizes) {

    let sumA = 0;
    let sumB = 0;

    for (let num of aliceSizes) {
        sumA += num;
    }

    for (let num of bobSizes) {
        sumB += num;
    }

    let diff = (sumA - sumB) / 2;

    let set = new Set(bobSizes);

    for (let num of aliceSizes) {

        let target = num - diff;

        if (set.has(target)) {
            return [num, target];
        }
    }
};
