var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

function isPalindrome(num) {
    var str = "" + num;
    var rev = "";

    for (var i = str.length - 1; i >= 0; i--) {
        rev += str.charAt(i);
    }

    return str === rev;
}

var answer = -1;

for (var X = 0; X <= 100000; X++) {
    var val = N + X;

    if (val % K === 0 && isPalindrome(val)) {
        answer = X;
        break;
    }
}

alert(answer);