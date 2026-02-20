import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import tasksAPI from '@/shared/api/tasks';

const tasksReducer = (state, action) => {
  //  редьюсер для управления состоянием задач,
  // который принимает текущее состояние и действие,
  //  и возвращает новое состояние в зависимости от типа действия
  switch (action.type) {
    case 'SET_ALL': {
      return Array.isArray(action.tasks) ? action.tasks : state;
      // если payload содержит массив задач, возвращаем его, иначе возвращаем текущее состояние
    }
    case 'ADD': {
      return [...state, action.task];
      // добавляем новую задачу в массив задач, возвращая новый массив с добавленной задачей
    }
    case 'TOGGLE_COMPLETE': {
      const { id, isDone } = action;

      return state.map((task) => {
        return task.id === id ? { ...task, isDone: isDone } : task;
      });
      // возвращаем новый массив задач, где для задачи с указанным id обновляем поле isDone,
      // а для остальных задач возвращаем их без изменений
    }
    case 'DELETE': {
      return state.filter(({ id }) => id !== action.id);
      // возвращаем новый массив задач, исключая задачу с указанным id
    }
    case 'DELETE_ALL': {
      return [];
      // возвращаем пустой массив задач, удаляя все задачи
    }
    default: {
      return state;
    }
  }
};

const useTasks = () => {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  // состояние для хранения списка задач, управляемое с помощью редьюсера
  // dispatch - функция для отправки действий в редьюсер,
  // которая позволяет обновлять состояние задач в зависимости от типа действия

  const [searchQuery, setSearchQuery] = useState(''); // состояние для хранения текста из поля поиска
  const [disappearingTaskId, setDisappearingTaskId] = useState(null); // состояние для хранения id задачи, которая исчезает
  const [appearingTaskId, setAppearingTaskId] = useState(null); // состояние для хранения id задачи, которая появляется

  const newTaskInputRef = useRef(null); // ref для доступа к полю ввода новой задачи

  const deleteAllTasks = useCallback(() => {
    const isConfirmed = confirm('Вы уверены, что хотите удалить все задачи?'); // запрашиваем подтверждение у пользователя
    if (isConfirmed) {
      tasksAPI.deleteAll(tasks).then(() => dispatch({ type: 'DELETE_ALL' })); // после удаления всех задач обновляем состояние, чтобы отобразить пустой список задач
    }
  }, [tasks]);

  const deleteTasks = useCallback((taskId) => {
    tasksAPI.delete(taskId).then(() => {
      setDisappearingTaskId(taskId); // устанавливаем id задачи, которая исчезает
      setTimeout(() => {
        dispatch({ type: 'DELETE', id: taskId }); // удаляем задачу из состояния с помощью редьюсера
        setDisappearingTaskId(null); // сбрасываем id исчезающей задачи после удаления из состояния
      }, 400); // удаляем задачу из состояния через 400 мс, чтобы дать время на анимацию исчезновения
    });
  }, []);

  const toggleTaskComplete = useCallback((taskId, isDone) => {
    tasksAPI.toggleComplete(taskId, isDone).then(() => {
      dispatch({ type: 'TOGGLE_COMPLETE', id: taskId, isDone });
      // обновляем состояние задачи с помощью редьюсера,
      // передавая id задачи и новое значение isDone, чтобы отобразить изменения на странице
    });
  }, []);

  const addTask = useCallback((title, callbackAfterAdding) => {
    const newTask = {
      title,
      isDone: false,
    };

    tasksAPI.add(newTask).then((addedTask) => {
      dispatch({ type: 'ADD', task: addedTask }); // добавляем новую задачу в список задач, используя редьюсер
      callbackAfterAdding(); // вызываем коллбек после добавления задачи, чтобы выполнить дополнительные действия, например, очистить поле ввода новой задачи
      setSearchQuery(''); // очищаем поле поиска
      newTaskInputRef.current.focus(); // устанавливаем фокус на поле ввода новой задачи
      setAppearingTaskId(addedTask.id); // устанавливаем id задачи, которая появляется
      setTimeout(() => {
        setAppearingTaskId(null); // сбрасываем id появляющейся задачи через 400 мс, чтобы дать время на анимацию появления
      }, 400);
    });
  }, []);

  useEffect(() => {
    newTaskInputRef.current.focus();
    tasksAPI.getAll().then((tasks) => dispatch({ type: 'SET_ALL', tasks }));
    // при загрузке компонента получаем все задачи с сервера и устанавливаем их в состояние с помощью редьюсера
  }, []);

  const renderCount = useRef(0); // ref для хранения количества рендеров компонента

  useEffect(() => {
    renderCount.current += 1; // увеличиваем счетчик рендеров при каждом рендере компонента
    //console.log(`Компонент Todo отрендерился ${renderCount.current} раз(а)`); // выводим количество рендеров в консоль
  }); // без массива зависимостей, чтобы эффект выполнялся при каждом рендере компонента

  const filteredTasks = useMemo(() => {
    const clearSearchQuery = searchQuery.trim().toLowerCase(); // обрезаныем пробелы и переводим в нижний регистр

    return clearSearchQuery.length > 0
      ? tasks.filter(({ title }) =>
          title.toLowerCase().includes(clearSearchQuery),
        )
      : null;
  }, [searchQuery, tasks]); // фильтруем задачи при изменении списка задач или текста в поле поиска

  return {
    tasks,
    filteredTasks,
    deleteTasks,
    deleteAllTasks,
    toggleTaskComplete,
    newTaskInputRef,
    onAddTask: addTask,
    searchQuery,
    setSearchQuery,
    disappearingTaskId,
    appearingTaskId,
  };
};

export default useTasks;
