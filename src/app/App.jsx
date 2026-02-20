import Router from './routing';
import TaskPage from '@/pages/TaskPage'; 
import TasksPage from '@/pages/TasksPage';
import './styles';

const App = () => {
  const routes = {
    '/': TasksPage, // маршрут для главной страницы
    '/tasks/:id': TaskPage, // маршрут для страницы с деталями задачи, здесь 123 - это пример ID задачи, в реальном приложении нужно будет динамически подставлять ID
    '*': () => <h1>404 Not Found</h1>, // маршрут для несуществующих страниц
  }; // определяем маршруты и соответствующие им компоненты страниц

  return (
    <Router routes={routes} /> // рендерим компонент Router, передавая ему маршруты
  );
};

export default App;
