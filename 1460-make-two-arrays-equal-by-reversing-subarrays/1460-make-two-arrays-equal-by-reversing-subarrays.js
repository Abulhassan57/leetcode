/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
var canBeEqual = function(target, arr) {
     let map = new Map();

    for (let num of target) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    for (let num of arr) {
        if (!map.has(num)) {
            return false;
        }

        map.set(num, map.get(num) - 1);
        if (map.get(num) === 0) {
            map.delete(num);
        }
    }
    return map.size === 0;
};