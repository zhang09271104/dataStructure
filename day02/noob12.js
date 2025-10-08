//https://www.nowcoder.com/practice/1c0ce3c9134f45edbcd4343f9d5e320a?tpId=383&tqId=308928&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page
const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    const lines = await readline()
    const arr = []
    if (parseInt(lines) >= 1000 && parseInt(lines) <= 9999) {
        for (let i = 0; i < lines.length; i++) {
            arr.unshift(lines[i])
        }
        console.log(arr.join(''))
    }else{
        console.log('输入了非法字符或不是范围内的数字')
    }

    rl.close()
}()