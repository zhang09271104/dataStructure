/*NC283 数组中重复的数字
* https://www.nowcoder.com/practice/6fe361ede7e54db1b84adc81d09d8524?tpId=196&tqId=39734&rp=1&sourceUrl=%2Fexam%2Foj%2Fta%3FtpId%3D196&difficulty=undefined&judgeStatus=undefined&tags=578&title=%E9%87%8D%E5%A4%8D
*
*描述
在一个长度为n的数组里的所有数字都在0到n-1的范围内。 数组中某些数字是重复的，但不知道有几个数字是重复的。也不知道每个数字重复几次。请找出数组中任意一个重复的数字。 例如，如果输入长度为7的数组[2,3,1,0,2,5,3]，那么对应的输出是2或者3。存在不合法的输入的话输出-1

数据范围：0≤n≤10000
进阶：时间复杂度O(n)，空间复杂度O(n)

示例1
输入：
[2,3,1,0,2,5,3]

返回值：
2

说明：
2或3都是对
*
* */

function duplicate( numbers ) {
    //实例化set来存储非重复元素
    const set=new Set();
    for(let i=0;i<numbers.length;i++) {
        //如果set存在numbers数组的元素则直接返回该元素结束for遍历
        if(set.has(numbers[i])) {
            return numbers[i];
        }else{
            //否则该添加numbers[i]添加在set中
            set.add(numbers[i])
        }
    }

    return -1


}


const rl=require('readline').createInterface({input:process.stdin})
var ter=rl[Symbol.asyncIterator]()
const readLine=async()=>(await ter.next()).value;

void async  function(){
    const inputLine=JSON.parse(await readLine());
   console.log( duplicate(inputLine))
    rl.close();
}()

