let Appointmenttimes = [1,2,2,3,5,6]

function minTotalWaitingTime (times) {
    times.sort((a,b) => a-b);

const waittime = 0;
const patientwaittime = 0;

for (let i=0; i < times.length -1; i++){
currentWait += times[i];
totalWaitingTime += currentWait;
}

return totalWaitingTime;

};

//Call the function
console.log(minTotalWaitingTime(Appointmenttimes));