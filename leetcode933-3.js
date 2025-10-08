//计数器
class RecentCounter{
    constructor(){
        this.queue = [];
    }
    ping(t){
        this.queue.push(t);
        while(this.queue[0]<t - 3000){
            this.queue.shift();
        }
        return this.queue.length

    }
}

const rl=require('readline').createInterface({input:process.stdin})
var ter=rl[Symbol.asyncIterator]()
const readline=async ()=>(await ter.next()).value;

void async function(){
    const operationLine=await readline()
    const inputLine=await readline()

    const operation=JSON.parse(operationLine)
    const input=JSON.parse(inputLine)

    const output=[null]
    const counter=new RecentCounter();

    for(let i=1; i < operation.length; i++){
        const t=input[i][0];
        output.push(counter.ping(t));
    }

    console.log(JSON.stringify(output));

    rl.close()
}()

