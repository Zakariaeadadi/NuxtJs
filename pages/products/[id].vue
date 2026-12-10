<template>
    <div>
        <p v-if="status !== 'success'" class="text-gray-500">Chargement du produit...</p>
        <ProductDetails v-else-if="product" :product="product" />
    </div>
</template>

<script setup>
    const route = useRoute()
    const id = route.params.id

    definePageMeta({ layout: 'product' })

    // key unique par id + requête faite dans le navigateur
    const { data: product, status } = await useFetch(
        `https://fakestoreapi.com/products/${id}`,
        { key: `product-${id}`, server: false }
    )

    // Erreur 404 si le produit n'existe pas (affiche error.vue)
    watch(status, (s) => {
        if (s === 'error' || (s === 'success' && !product.value)) {
            showError({ statusCode: 404, statusMessage: 'Product does not exist' })
        }
    }, { immediate: true })
</script>

<style scoped>
    p {
        margin: 20px 0;
    }

    h2 {
        margin-bottom: 20px;
        font-size: 32px;
    }
</style>
