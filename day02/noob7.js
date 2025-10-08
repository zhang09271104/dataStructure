//https://www.nowcoder.com/practice/30ccb6041bce43c6989b910dc46d391c?tpId=383&tqId=1180467&sourceUrl=%2Fexam%2Foj%3Fpage%3D1%26tab%3D%25E7%25AE%2597%25E6%25B3%2595%25E5%25AD%25A6%25E4%25B9%25A0%25E7%25AF%2587%26topicId%3D383

const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    const lines = await readline()
    const arr = lines.split(' ')
    const c = parseInt(arr[0])
    const d = parseInt(arr[1])

    if (c >= 1 && d <= 10e9) {
        const result = (d/c)*100
        console.log(result.toFixed(3)+ '%')
    }

    rl.close()
}()