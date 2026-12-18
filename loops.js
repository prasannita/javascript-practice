//if-else 
    /*const flag = true ;
if(flag)
{
    console.log("Condition satisfied");
}
else 
{
    console.log("condition not satisfied");
}

if (!flag)
{
    console.log("condition satisfied");
}
else
{
    console.log(flag);
    console.log("Condition not satisfied");
}

//While loop --> when we don't know how many times we want to execute the loop, we use while loop.

/*let i=0;
while (i<5)
{
    i++;
    console.log (i);
}

//DO-while loop --> one round of loop will run before checking the condition, even if the condition is false, it will run once.

let j=0;
do 
{
  j++;
} while (j<6);
    console.log(j);  */


//for loop 

for (i=0;i<=10;i++)
{
    if(i%2==0)
    console.log(i);
}



console.log(111111111111);

let n=0;
for (k=0;k<=200;k++)
{
    if(k%2==0 && k%5==0)
    {
        n++;
        console.log(k);
        if (n==3)
        break;
    }
    
}