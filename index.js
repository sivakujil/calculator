function multiplication(a, b) {
    return( a * b) ;
}
function divide(a, b) {
    return (a / b);
}
function add(a, b) {
    return (a + b);
}
function subtraction(a, b) {
    return (a -b);
} 
function calculate(a, b, callback) {
    return callback(a, b);
} 
function calculate(callback) {
    let  num1 = (document.getElementById("num1").value);
    let num2 = (document.getElementById("num2").value); 
    let result = callback(num1, num2);
    document.getElementById("result").innerText = "Result: " + result;
}
add(a,b);