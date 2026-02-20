import localAPI from './local';
import serverAPI from './server';

const isLocal = import.meta.env.VITE_STATIC_BACKEND === 'true'; 
// определяем, использовать ли локальную или серверную API на основе переменной окружения

const tasksAPI = isLocal ? localAPI : serverAPI;
// выбираем API в зависимости от значения переменной окружения

export default tasksAPI;
// экспортируем выбранную API для использования в других частях приложения 