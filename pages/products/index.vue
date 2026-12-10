<template>
    <div>
        <p v-if="status === 'pending' || status === 'idle'" class="text-gray-500">
            Chargement des produits...
        </p>
        <p v-else-if="error" class="text-red-600">
            Impossible de charger les produits : {{ error.message }}
        </p>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div v-for="product in products" :key="product.id">
                <ProductCard :product="product" />
            </div>
        </div>
    </div>
</template>

<script setup>
    definePageMeta({ layout: 'product' })
    useHead({ title: 'Products - FakeStore' })

    // server: false => la requête est faite par le navigateur du visiteur
    const { data: products, error, status } = await useFetch(
        'https://fakestoreapi.com/products',
        { server: false }
    )
</script>
