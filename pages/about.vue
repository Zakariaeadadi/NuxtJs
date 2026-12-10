<template>
    <section class="card max-w-3xl mx-auto p-8">
        <h1 class="text-3xl font-bold mb-4">À propos</h1>
        <p class="mb-4">
            Cette application a été réalisée dans le cadre du TP 1 de
            <strong>Specialized Platform Development 2</strong> (ENSAS - GIIA).
        </p>
        <p class="mb-4">Elle illustre les notions suivantes de Nuxt 3 :</p>
        <ul class="list-disc pl-6 space-y-1">
            <li>le routage automatique via le dossier <code>pages/</code> ;</li>
            <li>les layouts réutilisables (<code>default</code> et <code>Product</code>) ;</li>
            <li>les composants auto-importés (<code>ProductCard</code>, <code>ProductDetails</code>) ;</li>
            <li>la récupération de données avec <code>useFetch</code> ;</li>
            <li>le déploiement sur Netlify.</li>
        </ul>
    </section>
</template>

<script setup>
    useHead({ title: 'About - FakeStore' })
</script>
