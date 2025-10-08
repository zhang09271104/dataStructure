//https://www.nowcoder.com/practice/34d3911bf2fd48a285f6396e886a1259?tpId=383&tqId=292276&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page
const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    const lines = await readline()
    const arr = lines.split(' ')

    const a = parseInt(arr[0])
    const b = parseInt(arr[1])
    if (a >= 1 && b <= 10e4) {
        const result1 = (a / b).toString().split('.')
        const result2 = a % b
        console.log(result1[0] + ' ' + result2)
    }

    rl.close()
}()