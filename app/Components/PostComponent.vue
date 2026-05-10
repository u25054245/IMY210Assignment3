<script setup>
    defineProps(['post']);
</script>

<template>
    <div class="card">
        <p class="title">{{ post.title }} - {{ post.author }}</p>
        <p>{{ post.snippet }}</p>
        <NuxtLink :to="`/posts/${post.documentId}`" class="link">View post</NuxtLink>
    </div>
</template>

<style scoped>
    .title {
        font-size: 20px;
        font-weight: bold;
    }

    .title {
        font-weight: bold;
    }

    .link {
        text-decoration: none;
        color: black;
        border: black solid 1px;
        border-radius: 10px;
        padding: 10px;
        background-color: white;
    }

    .link:hover {
        background-color: black;
        color: white;
        transition: ease-in-out 0.2s;
    }
</style>