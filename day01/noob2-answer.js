const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void (async function () {
    rl.question("", (input) => {
        const n = parseInt(input);
        console.log(n);
        rl.close();
    });
})();

//方案二：
// const rl=require('readline').createInterface({input:process.stdin})
// const iter=rl[Symbol.asyncIterator]()
// const readline=async()=>(await iter.next()).value
//
// void async function(){
//     const lines=await readline()
//     console.log(parseInt(lines))
//     rl.close()
// }()