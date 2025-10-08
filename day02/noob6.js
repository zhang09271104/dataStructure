//https://www.nowcoder.com/practice/07fde707001048db8342a4be16c7d4b0?tpId=383&tqId=308925&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page

const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    const arr=lines.split(' ')

    const a =parseInt(arr[0])
    const b =parseInt(arr[1])
    console.log(a+b)
    rl.close()
}()