/**
 * @param {string} sequence
 * @param {string} word
 * @return {number}
 */
var maxRepeating = function(sequence, word) {
    //we can solve using includes & while loop
    let count=0;
    let repeated=word;

    while(sequence.includes(repeated)){
        count++;
        repeated=repeated+word;
    }
    return count;
};