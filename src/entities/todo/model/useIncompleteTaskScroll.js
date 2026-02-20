import { useRef } from 'react';

const useIncompleteTaskScroll = (tasks) => {
  const firstIncompleteTaskRef = useRef(null); // ref для доступа к первой незавершенной задаче
  const firstIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id; // id первой незавершенной задачи

  return {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  };
};

export default useIncompleteTaskScroll;
