import { reactive } from "vue"


const dataStorage = reactive({
    dataIncome: [],
    dataOutgoing: [],
    total: 0,
    totalIncome: 0,
    totalOutgoing: 0
})

export const addAndCalculate = (name, summ, mode) => {
    let array;
    mode === 'income' ?  array = dataStorage.dataIncome : array = dataStorage.dataOutgoing
    const duplicate = array.find(item => item.name === name)
    
    if(duplicate) {
        duplicate.summ += summ
    } else {
        array.push({name: name, summ: summ})
    }
}
export default dataStorage