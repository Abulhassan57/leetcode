/**
 * @param {string} s
 * @return {number}
 */
var countSegments = function(s) {
    // if (s.length === 0) {
    //     return 0;
    // }

    // let arr = s.split(" ");
    // let count = 0;

    // for (let word of arr) {
    //     if (word !== "") {
    //         count++;
    //     }
    // }
    // return count;
    let count = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] !== ' ' && (i === 0 || s[i - 1] === ' ')) {
            count++;
        }
    }

    return count;
};