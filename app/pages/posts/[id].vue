<script setup>
    const route = useRoute();
    const id = route.params.id;

    const { data } = await useFetch(`http://localhost:1337/api/posts/${id}`);
    const post = data.value.data;
</script>

<template>
    <div class="everything">
        <div class="header">
            <h1>Blog Post</h1>
            <Nav />
        </div>
        
        <div class="content">
            <p class="title">{{ post.title }} - {{ post.author }}</p>

            <div v-for="block in post.content" :key="block" class="blog">
                <p v-for="child in block.children" :key="child">{{ child.text }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .everything {
        text-align: center;
        border: black solid 1px;
        border-radius: 10px;
        padding: 20px;
        background-color: #4A4A4A;
    }

    .header {
        text-decoration: underline;
        padding: 20px;
        border: black solid 1px;
        border-radius: 10px;
        background-color: #CBCBCB;
        margin-bottom: 20px;
    }

    .filter {
        padding: 20px;
    }

    .content {
        gap: 20px;
        max-width: 800px;
        margin: 0 auto;
        border: black solid 1px;
        border-radius: 10px;
        padding: 20px;
        background-color: #CBCBCB;
    }

    .title {
        text-decoration: underline;
        font-size: 24px;
        font-weight: bold;
    }
</style>