const STORAGE_KEY = 'tasks';

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; // если данных нет, возвращаем пустой массив
  } catch {
    return []; // если данные повреждены или не могут быть прочитаны, возвращаем пустой массив
  }
};

const write = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); // сохраняем массив задач в localStorage
};

const delay = (ms = 150) => {
  return new Promise((resolve) => setTimeout(resolve, ms)); // возвращаем промис, который разрешится через заданное время
};

const localIPA = {
  getAll: async () => {
    await delay(); // имитируем задержку при получении данных

    return read(); // читаем задачи из localStorage и возвращаем их
  },

  getAllById: async (id) => {
    await delay();

    return read().find((task) => task.id === id) ?? null; // читаем задачи из localStorage и возвращаем задачу с указанным id
  },

  add: async (task) => {
    await delay();
    const newTask = {
        ...task,
        id: crypto.randomUUID() ?? Date.now().toString(), // генерируем уникальный id для новой задачи
    }

    write([...read(), newTask]); // читаем текущие задачи, добавляем новую задачу и сохраняем обратно в localStorage

    return newTask; // возвращаем новую задачу с id
  },

  delete: async (id) => {
    await delay();

    const tasks = read().filter((task) => task.id !== id); // читаем задачи из localStorage и фильтруем их, исключая задачу с указанным id
    write(tasks); // сохраняем обновленный массив задач обратно в localStorage
  },

  deleteAll: async (tasks) => {
    await delay();

    write([]); // сохраняем пустой массив в localStorage, effectively deleting all tasks
  },

  toggleComplete: async (id, isDone) => {
    await delay();

    const tasks = read().map((task) => {
      if (task.id === id) {
        return { ...task, isDone }; // если id задачи совпадает, возвращаем новый объект задачи с обновленным полем isDone
      }
      return task; // иначе возвращаем задачу без изменений
    });

    write(tasks); // сохраняем обновленный массив задач обратно в localStorage
  },
};

export default localIPA;
