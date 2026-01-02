<template>
    <div class="list">
        <h2><slot></slot></h2>
        <div class="user" v-for="user of array">
            {{ user }}
            <span class="delete" @click="remove(user.name)">-</span>
        </div>
        
    </div>
</template>
<script setup>
import dataStorage from '@/dataStorage.js';
const props = defineProps(['mode'])

let array;

props.mode === 'income' ? array = dataStorage.dataIncome : array = dataStorage.dataOutgoing


const remove = (name) => {
    const item = array.findIndex(item => item.name === name)
    array.splice(item, 1)
}
    
</script>