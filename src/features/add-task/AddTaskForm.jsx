import { useContext, useState } from 'react';
import Button from '@/shared/ui/Button';
import Field from '@/shared/ui/Field';
import { TasksContext } from '@/entities/todo';

const AddTaskForm = (props) => {
  const { styles } = props;

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const { onAddTask, newTaskInputRef } =
    useContext(TasksContext);

  const [error, setError] = useState('');

  const clearNewTaskTitle = newTaskTitle.trim(); // удаляем пробелы в начале и конце строки для проверки на пустую строку
  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0; // проверяем, является ли строка пустой (после удаления пробелов)

  const onSubmit = (event) => {
    event.preventDefault(); // отмена стандартного поведения формы

    if (!isNewTaskTitleEmpty) {
      onAddTask(
        clearNewTaskTitle,
        () => setNewTaskTitle(''), // коллбек для очистки поля ввода после добавления задачи  
      ); // вызываем функцию добавления задачи, если строка не пустая
    }
  };

  const onInput = (event) => {
    const { value } = event.target;
    const clearValue = value.trim(); // удаляем пробелы в начале и конце строки для проверки на пустую строку
    const hasOnlySpaces = clearValue.length === 0 && value.length > 0; // проверяем, состоит ли строка только из пробелов (после удаления пробелов)

    setNewTaskTitle(value);
    setError(hasOnlySpaces ? 'The task cannot be empty' : ''); // устанавливаем сообщение об ошибке, если строка состоит только из пробелов, иначе очищаем сообщение об ошибке
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Field
        className={styles.field}
        id="new-task"
        label="New task title"
        type="text"
        error={error}
        value={newTaskTitle}
        onInput={onInput}
        ref={newTaskInputRef}
      />
      <Button isDisabled={isNewTaskTitleEmpty} type="submit">
        Add
      </Button>
    </form>
  );
};

export default AddTaskForm;
