<script setup>
import { Button, Navbar, Hero } from '@ivokonstantinow/vue-ui-library'

const navLinks = [
  { label: 'Inicio', href: '/', active: true },
  { label: 'Productos', href: '/productos' },
  { label: 'Contacto', href: '/contacto' }
]
</script>

<template>
  <Navbar logo-text="Mi App" :links="navLinks" sticky>
    <template #actions>
      <Button size="small" variant="primary">Login</Button>
    </template>
  </Navbar>

  <Hero
    variant="gradient"
    title="¡Funcionando! 🎉"
    subtitle="Tu biblioteca Vue UI Library desde npm"
  >
    <template #actions>
      <Button variant="secondary" size="large">
        ¡Increíble!
      </Button>
    </template>
  </Hero>
</template>