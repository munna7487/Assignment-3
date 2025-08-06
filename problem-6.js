/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var now=startingSalary*(1.05**experience);
console.log(now.toFixed(2));