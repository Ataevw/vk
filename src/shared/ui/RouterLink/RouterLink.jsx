import { BASE_URL } from "@/shared/constants";

const RouterLink = (props) => {
  const { to, children, ...rest } = props;

  const handleClick = (event) => {
    event.preventDefault(); // Предотвращаем стандартное поведение ссылки
    window.history.pushState(null, '', to); // Меняем URL без перезагрузки страницы
    window.dispatchEvent(new PopStateEvent('popstate')); // Генерируем событие для обновления компонента при изменении URL
  };

  return (
    <a href={`${BASE_URL}${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

export default RouterLink;
