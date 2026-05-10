<script setup>
    const emit = defineEmits(['categorySelected']);
</script>

<template>
    <div>
        <select @change="emit('categorySelected', $event.target.value)">
            <option value="">All Categories</option>
            <option value="Travel">Travel</option>
            <option value="Technology">Technology</option>
            <option value="Food">Food</option>
            <option value="Books">Books</option>
        </select>
    </div>
</template>