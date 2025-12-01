import { createApp } from 'vue'
import './style.css'
import './vue-ui-library.css'  // ← CSS copiado localmente
import App from './App.vue'

// ⭐ Importar CSS de la biblioteca
import '@ivokonstantinow/vue-ui-library/dist/vue-ui-library.css'

createApp(App).mount('#app')