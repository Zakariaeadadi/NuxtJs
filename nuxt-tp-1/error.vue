<template>
    <div class="container mx-auto p-8 text-center">
        <h1 class="text-5xl font-bold mb-4">{{ error.statusCode }}</h1>
        <p class="text-xl text-gray-600 mb-8">{{ error.statusMessage || 'Une erreur est survenue' }}</p>
        <button class="btn" @click="handleError">Retour à l'accueil</button>
    </div>
</template>

<script setup>
    const props = defineProps(['error'])
    const handleError = () => clearError({ redirect: '/' })
</script>
