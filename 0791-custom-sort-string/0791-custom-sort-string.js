/**
 * @param {string} order
 * @param {string} s
 * @return {string}
 */
var customSortString = function(order, s) {
    let map = new Map();

    // Count frequency of characters in s
    for (let char of s) {
        map.set(char, (map.get(char) || 0) + 1);
    }
    let result = "";

    // Follow the custom order
    for (let char of order) {

        if (map.has(char)) {

            let count = map.get(char);

            for (let i = 0; i < count; i++) {
                result += char;
            }
            map.delete(char);
        }
    }
    // Add remaining characters
    for (let [char, count] of map) {
        for (let i = 0; i < count; i++) {
            result += char;
        }
    }
    return result;
};