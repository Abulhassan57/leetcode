/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
var mostCommonWord = function(paragraph, banned) {
    paragraph = paragraph.toLowerCase();

    let words = paragraph.replace(/[!?',;.]/g, " ").split(" ");

    let bannedSet = new Set(banned);

    let map = new Map();

    for(let word of words){
        if(word === "" || bannedSet.has(word)){
            continue;
        }
        map.set(word, (map.get(word) || 0) + 1);
    } 
    let max = 0;
    let result = "";

    for(let [word, count] of map){
        if(count > max){
            max = count;
            result = word;
        }
    }
    return result;
};