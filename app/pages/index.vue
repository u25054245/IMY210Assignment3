<script setup>
    const { data } = await useFetch('http://localhost:1337/api/posts');
    const posts = data.value.data;

    const selectedCategory = ref('');

    const filteredPosts = computed(function() {
        if(!selectedCategory.value) return posts;

        return posts.filter(post => post.category === selectedCategory.value);
    })
</script>

<template>
    <div class="everything">
        <div class="header">
            <h1>Blog Posts</h1>
            <Nav />
        </div>

        <div class="filter">
            <CategoryFilter @categorySelected="selectedCategory = $event" />
        </div>

        <div class="content">
            <div v-for="post in filteredPosts" :key="post.id" class="PostComponent">
                <PostComponent :post='post' />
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
    }

    .filter {
        padding: 20px;
    }

    .content {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        max-width: 800px;
        margin: 0 auto;
        margin-top: 20px;
    }

    .PostComponent {
        border: black solid 1px;
        border-radius: 10px;
        padding: 20px;
        background-color: #CBCBCB;
    }
</style>