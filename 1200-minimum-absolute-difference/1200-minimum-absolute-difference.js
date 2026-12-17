/**
 * @param {number[]} arr
 * @return {number[][]}
 */
var minimumAbsDifference = function(arr) {
    arr.sort((a, b) => a - b);

    let min = Infinity;

    for (let i = 0; i < arr.length - 1; i++) {

        let diff = arr[i + 1] - arr[i];

        if (diff < min) {
            min = diff;
        }
    }
    let result = [];

    for (let i = 0; i < arr.length - 1; i++) {

        let diff = arr[i + 1] - arr[i];

        if (diff === min) {
            result.push([arr[i], arr[i + 1]]);
        }
    }
    return result;
};