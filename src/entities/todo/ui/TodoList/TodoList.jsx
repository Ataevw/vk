import { memo, useContext } from 'react';
import { TasksContext, TodoItem } from '@/entities/todo';

const TodoList = (props) => {
  const { styles } = props;
  const { tasks, filteredTasks } = useContext(TasksContext);

  const hasTasks = tasks.length > 0;
  const isEmptyFileteredTasks = filteredTasks?.length === 0; // проверяем, что отфильтрованный массив пуст

  if (!hasTasks) {
    return <div className={styles.emptyMessage}>There are no tasks yet</div>;
  }

  if (hasTasks && isEmptyFileteredTasks) {
    // если нет задач и отфильтрованный массив пуст
    return <div className={styles.emptyMessage}>No tasks found</div>;
  }

  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map((task) => (
        // Если filteredTasks не null, используем его, иначе tasks
        <TodoItem className={styles.item} key={task.id} {...task} />
      ))}
    </ul>
  );
};

export default memo(TodoList);
