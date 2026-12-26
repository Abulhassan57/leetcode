/**
 * @param {number[]} deck
 * @return {boolean}
 */
var hasGroupsSizeX = function(deck) {
    let map = new Map();

    for(let num of deck){
        map.set(num, (map.get(num) || 0) + 1);
    }

    let gcd = function(a, b){
        if(b === 0){
            return a;
        }

        return gcd(b, a % b);
    }

    let result = 0;

    for(let count of map.values()){
        result = gcd(result, count);
    }

    return result >= 2;
};