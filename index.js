//  Q-1 Find the smaller angle


function minimal_angle(h , m){
    h = h % 12;
    let minute_angle = 6 * m;
    let hour_angle = 30 * h + 0.5 * m;
    let angle = Math.abs (hour_angle - minute_angle);

    return Math.min(angle , 360 - angle)
}
console.log(minimal_angle(5 , 30));
console.log(minimal_angle(6 , 0));

// Q-2 Check whether the year is Leap year or not.

function Check_Leap(N){
    if((N % 4 === 0 && N % 100 !== 0) || (N % 400 === 0)){
        return "Leap Year";
    } else {
        return "Non Leap Year"
    }
}

let year = 2012;
console.log(Check_Leap(year));

// Q-3 Perfect Number Check.

function Perfect_Check(N){
    let sum = 0;
    for (let i = 1; i <= N / 2; i++){
        if (N % i === 0){
            sum += i;
        }
    }

    if (sum === N ){
        return "Yes";
    } else {
        return "NO"
    }
}

console.log(Perfect_Check(1));
console.log(Perfect_Check(6));
console.log(Perfect_Check(28));
console.log(Perfect_Check(96345));

// Q-4 Reverse a Number. 

function Reverse_Number(N){
    let reversed = N.toString().split('').reverse().join('');
    return parseInt(reversed ,10);

}
console.log(Reverse_Number(1900));
console.log(Reverse_Number(2012));
console.log(Reverse_Number(12345));

// Q-5 Substring Check. 

function Substring_Check(S1, S2) {
    if (S2.includes(S1)) {
        return "YES";
    } else {
        return "NO";
    }
}
let S1 = "Hii this is Prepbuddy";
let S2 = "Prepbuddy";
console.log(Substring_Check(S1, S2));