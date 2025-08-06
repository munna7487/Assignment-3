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
    console.log('Delete');
