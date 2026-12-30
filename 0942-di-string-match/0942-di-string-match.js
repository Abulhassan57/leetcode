/**
 * @param {string} s
 * @return {number[]}
 */
var diStringMatch = function(s) {
    
    let left = 0;
    let right = s.length;
    let result = [];

    for (let i = 0; i < s.length; i++) {
        if (s[i] === 'I') {
            result.push(left);
            left++;
        }
        else {
            result.push(right);
            right--;
        }
    }
    result.push(left);
    return result;
};