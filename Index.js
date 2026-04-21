let isShow=true;
const myFun=()=>
{
    let display=document.getElementById("display")
    if(isShow)
    {
        display.src="https://picsum.photos/id/238/200"
        isShow=!isShow
    }
    else
    {
        display.src="https://picsum.photos/id/237/200"
        isShow=!isShow
    }
}