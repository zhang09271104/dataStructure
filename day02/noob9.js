//https://www.nowcoder.com/practice/1c0ce3c9134f45edbcd4343f9d5e320a?tpId=383&tqId=308928&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page
const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline =async()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    const a=parseInt(lines)
    if(a>=-10e9&&a<=10e9){
        console.log(Math.abs(a%10))
    }
    rl.close()
}()