//https://www.nowcoder.com/practice/031db23916904f4fad72198fe491b47b?tpId=383&tqId=308929&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page

const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    const a=Math.floor((parseInt(lines)/10)%10)

    console.log(a)
    rl.close()
}()