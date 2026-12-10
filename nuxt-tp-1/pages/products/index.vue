<template>
    <div>
        <p v-if="error" class="text-red-600">
            Impossible de charger les produits : {{ error.message }}
        </p>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div v-for="product in products" :key="product.id">
                <!-- Les composants du dossier components/ sont auto-importés -->
                <ProductCard :product="product" />
            </div>
        </div>
    </div>
</template>

<script setup>
    // Utilise le layout layouts/Product.vue
    definePageMeta({ layout: 'product' })
    useHead({ title: 'Products - FakeStore' })

    // Récupération des produits depuis fakestoreapi.com
    const { data: products, error } = await useFetch('https://fakestoreapi.com/products')
</script>
