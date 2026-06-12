// 1. Извлекаем нужные функции из глобальных объектов библиотек
const { createVuetify } = Vuetify;
const { createRouter, createWebHashHistory } = VueRouter; // Добавили роутер

// 2. Компонент одной карточки (оставляем вашу логику без изменений)
let PlanComponent = {
    template: '#plan-template',
    props: {
        name: { type: String, required: true },
        selected: { type: Boolean, default: false }
    },
    methods: {
        select() {
            this.$emit('select', this.name)
        }
    }
}

// 3. Компонент главной страницы со списком планов
let PlanPickerComponent = {
    components: { 
        'plan': PlanComponent 
    },
    template: '#plan-picker-template',
    data() {
        return {
            plans: ['The Single', 'The Curious', 'The Addict'],
            selectedPlan: null
        }
    },
    methods: {
        selectPlan(plan) {
            this.selectedPlan = plan
        },
        // Добавили метод перехода на страницу деталей при клике на "Продолжить"
        goToDetails() {
            // Заменяем пробелы дефисами для красивого URL (например, /plan/The-Single)
            const urlSafeName = this.selectedPlan.replace(/\s+/g, '-');
            this.$router.push(`/plan/${urlSafeName}`);
        }
    }
}

// 4. НОВЫЙ КОМПОНЕНТ: Страница "О нас" (нужен для роутера)
let AboutComponent = {
    template: '#about-template'
}

// 5. НОВЫЙ КОМПОНЕНТ: Страница деталей выбранного плана (нужен для роутера)
let PlanDetailComponent = {
    template: '#plan-detail-template'
}

// 6. НАСТРОЙКА МАРШРУТОВ (Интегрируем знания из ваших видеоуроков)
const router = createRouter({
    // Используем хэш-историю, чтобы приложение работало при обычном клике на index.html
    history: createWebHashHistory(),
    routes: [
        { path: '/', component: PlanPickerComponent },       // Главная страница со списком
        { path: '/about', component: AboutComponent },       // Страница "О нас"
        { path: '/plan/:id', component: PlanDetailComponent } // Динамическая страница деталей плана
    ]
});

// 7. Инициализируем Vuetify
const vuetify = createVuetify();

// 8. Создаем Vue приложение
const app = Vue.createApp({});

// 9. Обязательно подключаем оба плагина перед монтированием
app.use(router);  // Внедряем роутер
app.use(vuetify); // Внедряем Vuetify

app.mount('#app');