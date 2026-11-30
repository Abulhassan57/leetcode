/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
    let arr=s.split(" ");

    for(let i=0; i<arr.length; i++){
        if(arr[i]=arr[i].split("").reverse().join(""));
    }
    return arr.join(" ");
};

//First one reverses the characters inside each word.
//Second one reverses the order of words in the array.