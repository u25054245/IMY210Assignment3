<template>
    <nav>
        <NuxtLink to="/" class="link">Home</NuxtLink>
        <NuxtLink to="/search" class="link">Search</NuxtLink>
    </nav>
</template>

<style scoped>
    nav {
        display: flex;
        padding: 10px;
        gap: 10px;
        justify-content: center;
        width: fit-content;
        margin: 0 auto;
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