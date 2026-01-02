<script setup>
import { reactive } from 'vue';

const props = defineProps(['name', 'type'])
const emits = defineEmits(['summ'])

const data = reactive(222)

const total = (data) => {
    emits('summ', data)
}


</script>

<template>
    <label :for="props.name">
        <slot />
        <input :type="props.type" :name="props.name" v-model="data" @input="total(data)" />
    </label>
</template>