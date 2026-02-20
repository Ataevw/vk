import { useEffect, useState } from 'react';
import { BASE_URL } from '../../shared/constants';

const gerParentPath = () => {
  const pathName = window.location.pathname; // получаем текущий путь из URL

  return pathName.startsWith(BASE_URL) 
    ? pathName.slice(BASE_URL.length - 1) || '/' // если путь начинается с BASE_URL, удаляем его и возвращаем оставшуюся часть, или '/' если после удаления ничего не осталось
    : pathName; // если путь не начинается с BASE_URL, возвращаем его как есть
}

const matchPath = (path, route) => {
  const pathParts = path.split('/'); // /tasks/123 -> ['', 'tasks', '123']
  const routePaths = route.split('/'); // /tasks/:id -> ['', 'tasks', ':id']

  if (pathParts.length !== routePaths.length) {
    return null; // если количество частей в пути и маршруте не совпадает, возвращаем null
  }

  const params = {}; // объект для хранения параметров маршрута

  for (let i = 0; i < routePaths.length; i++) {
    if (routePaths[i].startsWith(':')) {
      const paramName = routePaths[i].slice(1); // извлекаем имя параметра из маршрута
      params[paramName] = pathParts[i]; // сохраняем значение параметра из пути
    } else if (routePaths[i] !== pathParts[i]) {
      return null; // если часть маршрута не совпадает с частью пути, возвращаем null
    }
  }

  return params; // возвращаем объект с параметрами, если путь соответствует маршруту
};

export const useRoute = () => {
  const [path, setPath] = useState(gerParentPath); // инициализируем состояние текущим путем при загрузке компонента

  useEffect(() => {
    const onLocationChange = () => {
      setPath(gerParentPath); // обновляем путь при изменении URL
    };

    window.addEventListener('popstate', onLocationChange); // слушаем событие изменения истории браузера

    return () => {
      window.removeEventListener('popstate', onLocationChange); // удаляем слушатель при размонтировании компонента
    };
  }, []);

  return path; // возвращаем текущий путь
};

const Router = (props) => {
  const { routes } = props; // получаем массив маршрутов из пропсов
  const path = useRoute(); // получаем текущий путь с помощью кастомного хука

  for (const route in routes) {
    const params = matchPath(path, route); // проверяем, соответствует ли текущий путь маршруту и извлекаем параметры

    if (params) {
      const Page = routes[route]; // если путь соответствует маршруту, получаем компонент страницы
      return <Page params={params} />; // рендерим компонент страницы, передавая ему параметры
    }
  }

  const NotFound = routes['*']; // если ни один маршрут не соответствует, получаем компонент для несуществующих страниц

  return <NotFound />; // рендерим компонент для несуществующих страниц
};

export default Router;
