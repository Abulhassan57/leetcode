/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function(n) {
    let matrix = [];

    for(let i = 0; i < n; i++) {
        matrix.push(new Array(n).fill(0));
    }

    let top = 0;
    let bottom = n - 1;
    let left = 0;
    let right = n - 1;

    let num = 1;

    while(top <= bottom && left <= right) {

        // Left to Right
        for(let i = left; i <= right; i++) {
            matrix[top][i] = num;
            num++;
        }
        top++;

        // Top to Bottom
        for(let i = top; i <= bottom; i++) {
            matrix[i][right] = num;
            num++;
        }
        right--;

        // Right to Left
        if(top <= bottom) {
            for(let i = right; i >= left; i--) {
                matrix[bottom][i] = num;
                num++;
            }
            bottom--;
        }

        // Bottom to Top
        if(left <= right) {
            for(let i = bottom; i >= top; i--) {
                matrix[i][left] = num;
                num++;
            }
            left++;
        }
    }
    return matrix;
};