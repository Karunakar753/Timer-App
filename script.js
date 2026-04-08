var cTime = document.querySelector("#cTime");
var cDate = document.querySelector("#cDate");
var cDay = document.querySelector("#cDay");

cDate.innerHTML = ' '
cTime.innerHTML = ' '
 
setInterval(() => {
    let hrs,min,sec,status;
    let Dateobj = new Date();
    hrs = Dateobj.getHours();
    min = Dateobj.getMinutes(); 
    sec = Dateobj.getSeconds();
    status=hrs>12?"PM":"AM";
    hrs = hrs%12
    hrs = hrs<10?`0${hrs}`:hrs;
    min = min<10?`0${min}`:min;
    sec = sec<10?`0${sec}`:sec;
    cTime.innerHTML = `${hrs} : ${min} : ${sec} ${status}`;
}, 1000);

let date = new Date();
cDate.innerHTML = date.toLocaleDateString();

const days={
    1:"Monday",
    2:"Tuesday",
    3:"Wednesday",  
    4:"Thursday",
    5:"Friday",
    6:"Saturday",
    0:"Sunday"
}
cDay.innerHTML = days[date.getDay()];

