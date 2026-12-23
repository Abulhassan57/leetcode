/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var hasMatch = function(s, p) {
    let parts = p.split("*")

    let first = parts[0]
    let second = parts[1]

    for(let i = 0; i < s.length; i++) {
        let index = s.indexOf(first, i)
        if(index === -1) {
            return false
        }

        let nextIndex = s.indexOf(second, index + first.length)

        if(nextIndex !== -1) {
            return true
        }

    }

    return false
};