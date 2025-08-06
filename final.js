/** Problem -01 ( Divide the Asset ) */
var area = 400;
//write your code here
var m=area/2;
console.log(m);
/** Problem -02 ( Cycle or Laptop ) */
var money =10000;
//write your code here
if(money>= 25000)
{
    console.log('Laptop');
}
 else if(money>=  10000 && money<25000)
{
    console.log('Cycle');
}
 else if(money<  10000)
{
    console.log('Chocolate');
}
/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var m=1;m<=lastDay;m++)
{
    if(m%3===0)
    {
        console.log(m,"- medicine");
    }
    else{
         console.log(m,"- rest");
    }
}
/** Problem 04 - (Delete / Store) */
var fileName= "munna#";
//write your code here
if(fileName[0]==='#')
{
    console.log('Store');
}

 else if(fileName.slice(-4)==='.pdf'||fileName.slice(-5)==='.docx')
{
    console.log('Store');
}
else
   {
     console.log('Delete');
   }

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
 var d=student.name+ student.roll+'.'+student.department+'@ph.ac.bd';
 console.log(d);
 /** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var now=startingSalary*(1.05**experience);
console.log(now.toFixed(2));
