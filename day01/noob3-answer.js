const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async ()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    console.log(parseFloat(lines).toFixed(3))

    rl.close()
}()