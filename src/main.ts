import { createPinia } from "pinia"
import { createApp } from "vue"

import App from "./app/app.vue"
import router from "./app/router"
// oxlint-disable-next-line import/no-unassigned-import
import "./assets/main.css"

const app = createApp(App)

app.use(createPinia())
app.use(router)

await router.isReady() // skip initial route transition
app.mount("#app")
