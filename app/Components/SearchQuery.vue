<script setup>
    const emit = defineEmits(['search']);
</script>

<template>
    <div>
        <input @input="emit('search', $event.target.value)" type="search"></input>
    </div>
</template>