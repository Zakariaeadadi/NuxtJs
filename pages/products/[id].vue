<template>
    <div>
        <ProductDetails :product="product" />
    </div>
</template>

<script setup>
    // Récupération de l'id depuis l'URL (/products/:id)
    const route = useRoute()
    const id = route.params.id

    // Utilise le layout layouts/Product.vue
    definePageMeta({ layout: 'product' })

    // La clé unique force un nouveau fetch pour chaque id
    // (sinon useFetch réutilise le résultat mis en cache)
    const { data: product } = await useFetch(
        `https://fakestoreapi.com/products/${id}`,
        { key: `product-${id}` }
    )

    // On lève une erreur si le produit n'existe pas, pour afficher error.vue
    // fatal force l'affichage de l'erreur même côté navigateur
    if (!product.value)
        throw createError({ statusCode: 404, statusMessage: "Product does not exist", fatal: true })

    useHead({ title: `${product.value.title} - FakeStore` })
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
