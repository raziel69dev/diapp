<script setup>
import { reactive } from 'vue';
import FormInput from './FormInput.vue';
import FormButton from './FormButton.vue';
import dataStorage, { addAndCalculate } from '@/dataStorage.js';
import UsersList from './UsersList.vue';

const formData = reactive({
    name: 222,
    summ: 222
})

const changeMode = reactive({
    mode: 'income'
})

</script>

<template>
  <form @submit.prevent>
    <FormInput name="name" type="text" @summ="emit => formData.name = emit">Имя</FormInput>
    <FormInput name="sum" type="number" @summ="emit => formData.summ = emit">Сумма</FormInput>
    <input type="radio" name="mode" value="income" checked @click="changeMode.mode = 'income'">Доход</input>
    <input type="radio" name="mode" value="outgoing" @click="changeMode.mode = 'outgoing'">Расход</input>
    <FormButton @click="addAndCalculate(formData.name, formData.summ)">
        Добавить
    </FormButton>

    <UsersList :mode="'income'">Оплачено:</UsersList>
    <UsersList :mode="'outgoing'">Затраты:</UsersList>
  </form>
</template>