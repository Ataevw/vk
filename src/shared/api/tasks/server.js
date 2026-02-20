const URL = 'http://localhost:3001/tasks';

const headers = {
  'Content-Type': 'application/json',
};

const serverIPA = {
  getAll: () => {
    return fetch(URL).then((response) => response.json());
  },

  getAllById: (id) => {
    return fetch(`${URL}/${id}`).then((response) => response.json()); // отправляем GET-запрос на сервер для получения данных задачи по id
  },

  add: (task) => {
    return fetch(URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(task), // преобразуем объект новой задачи в JSON-строку для отправки на сервер
    }).then((response) => response.json());
  },

  delete: (id) => {
    return fetch(`${URL}/${id}`, { method: 'DELETE' }); // отправляем DELETE-запрос на сервер для удаления задачи по id
  },
  
  deleteAll: (tasks) => {
    return Promise.all(
      tasks.map(({ id }) => {
        return serverIPA.delete(id); // отправляем DELETE-запрос на сервер для удаления каждой задачи по id
      }),
    );
  },

  toggleComplete: (id, isDone) => {
    return fetch(`${URL}/${id}`, {
      method: 'PATCH', // отправляем PATCH-запрос на сервер для обновления поля isDone задачи по id
      headers,
      body: JSON.stringify({ isDone }), // преобразуем объект с новым значением поля isDone в JSON-строку для отправки на сервер
    });
  },
};

export default serverIPA;
