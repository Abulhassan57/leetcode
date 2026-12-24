/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function(s1, s2) {
    
    let arr1 = s1.split(" ")
    let arr2 = s2.split(" ")

    let map = new Map()
    for(let word of arr1) {
        map.set(word, (map.get(word) || 0) + 1)
    }
    for(let word of arr2) {
        map.set(word, (map.get(word) || 0) + 1)
    }

    let result = []
    for(let [word, count] of map) {
        if(count === 1) {
            result.push(word)
        }
    }
    return result
};