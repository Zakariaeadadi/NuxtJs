<template>
    <div>
        <header class="shadow-sm bg-white">
            <nav class="container mx-auto p-4 flex justify-between">
                <NuxtLink to="/" class="font-bold btn">FakeStore</NuxtLink>
                <ul class="flex gap-4 items-center">
                    <li><NuxtLink to="/">Accueil</NuxtLink></li>
                    <li><NuxtLink to="/about">About</NuxtLink></li>
                    <li><NuxtLink to="/products">Products</NuxtLink></li>
                </ul>
            </nav>
        </header>

        <!-- Rendu des pages -->
        <div class="container mx-auto p-4">
            <slot />
        </div>
    </div>
</template>

<style scoped>
  .router-link-exact-active {
    color: #12b488;
  }
  /* Le bouton logo reste blanc sur fond vert */
  .btn.router-link-exact-active {
    color: #fff;
  }
</style>
