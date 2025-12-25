import {h} from 'vue'
import moment from 'moment'

export function formatterPercentage(cellValue){
    if(cellValue<0){
        return h('span', { style: 'color: red;' }, Math.round(cellValue*100,0)+'%')
    }else if(cellValue){
        return Math.round(cellValue*100,0)+'%'
    }else {
        return '...0%'
    }
}

export function formatterPercent(cellValue){
    if(cellValue){
        return Math.round(cellValue*100,0)+'%'
    }else {
        return '...0%'
    }
}

export function formatterThousandth(num){
    // 转成 Number 类型
    num = +num
    // 判断是否是一个合法数
    if (isNaN(num)) {
      return '请传入一个合法数'
    }
    let negative = false
    if(num<0){
        negative = true
        num = 0-num
    }
    num = '' + num
    let [intNum, floatNum] = num.split('.')
    // 整数部分前后反转
    intNum = intNum.split('').reverse().join('')
    // 现在就是从前往后替换千分位的‘,’了
    intNum = intNum.replace(/\d{3}/g, '$&,')
    // 最后再反转回去
    intNum = intNum.split('').reverse().join('')
    // 整数长度为是三的倍数情况 去除第一个‘,’
    if (intNum[0] === ',') {
      intNum = intNum.replace(',', '')
    }

    // 最后 整数 + 小数 返回 搞定！
    return (negative?'-':'')+intNum + (floatNum ? '.' + floatNum : '')
}

export function SumMethodSimple(param, columnIndex){
    //解构赋值
    //columns:所有列的集合
    const {
    columns,
    data
    } = param;
    //准备一个空的结果数组,用来存放每一列的和
    const sums = [];
    //设置最后一行的要设定的列值,这里有7列,选择第5,6列的位置
    columns.forEach((column, index) => {
    if (index === 0) {
        sums[index] = '合计';
        return;
    } else{
        const values = data.map(item => Number(item[1]));
        sums[index] = values.reduce((prev, curr, index) => {
        const value = Number(curr);
        //确定数据是否为空,不为空进行计算,为空返回原值
        if (!isNaN(value)) {
            //curr为数量,price为单价,求得每行的金额,再通过reduce累加求和
            return prev + curr;
        } else {
            return prev;
        }
        }, 0);
    }
    });
    
    sums.forEach((index, key) => {
      sums[key] = key==0?index:formatterThousandth(index)
    })
    //返回所有sums[index]的数组,组件内部会把每一列结果的数组, 解析为最后一行的数据
    return sums;
}

export function formatterDate(cellValue){
    if(cellValue){
        return moment(cellValue).format('YYYY-MM-DD')
    }else {
        return ''
    }
}