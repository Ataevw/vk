import { useEffect, useState } from 'react';
import tasksAPI from '@/shared/api/tasks';

const TaskPage = (props) => {
  const { params } = props; // Получаем ID задачи из пропсов, переданных Router'ом
  const taskId = params.id; // Извлекаем ID задачи из параметров
  const [task, setTask] = useState(null); // Состояние для хранения данных задачи
  const [isLoading, setIsLoading] = useState(true); // Состояние для отслеживания загрузки данных
  const [hasError, setHasError] = useState(false); // Состояние для отслеживания ошибок при загрузке данных

  useEffect(() => {
    tasksAPI
      .getAllById(taskId) // Получаем данные задачи по ID
      .then((data) => {
        setTask(data); // Сохраняем данные задачи в состоянии
        setHasError(false); // Устанавливаем флаг ошибки в false при успешной загрузке данных
      })
      .catch(() => {
        setHasError(true); // Устанавливаем флаг ошибки в true при возникновении ошибки
      })
      .finally(() => {
        setIsLoading(false); // Устанавливаем флаг загрузки в false после завершения загрузки данных
      });
  }, []); // Эффект для загрузки данных задачи при изменении ID

  if (isLoading) {
    return <div>Загрузка...</div>; // Показываем сообщение о загрузке данных
  }

  if (hasError) {
    return <div>Ошибка при загрузке данных задачи</div>; // Показываем сообщение об ошибке при загрузке данных
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.isDone ? 'Выполнено' : 'Не выполнено'}</p>
    </div>
  );
};

export default TaskPage;
