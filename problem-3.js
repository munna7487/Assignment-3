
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