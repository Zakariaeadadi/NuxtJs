<template>
    <section class="text-center py-16">
        <h1 class="text-5xl font-bold mb-6">Bienvenue sur FakeStore</h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Une petite boutique en ligne construite avec Nuxt 3 et Tailwind CSS.
            Les produits proviennent de l'API publique fakestoreapi.com.
        </p>
        <NuxtLink to="/products" class="btn text-lg">Voir les produits</NuxtLink>
    </section>
</template>

<script setup>
    useHead({ title: 'Accueil - FakeStore' })
</script>
