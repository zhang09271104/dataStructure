//https://www.nowcoder.com/practice/cd21e09482f24b03842f02ae3d403cad?tpId=383&tqId=308991&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page

const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    const a=Math.sqrt(parseInt(lines))

    console.log(Math.floor(a))
    rl.close()
}()