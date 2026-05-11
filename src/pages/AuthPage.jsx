import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Button from '../components/Button.jsx';
import FormField from '../components/FormField.jsx';

export default function AuthPage({ mode, navigate }) {
  const isLogin = mode === 'login';
  const title = isLogin ? 'Вход на сайт' : 'Регистрация';
  const description = isLogin ? 'Введите логин и пароль для входа.' : 'Создайте аккаунт для комментариев и подписки.';

  return (
    <div className="authPage">
      <Breadcrumbs navigate={navigate} items={[{ title }]} />

      <section className="authCard">
        <div className="authTitle">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <form className="authForm" onSubmit={(event) => event.preventDefault()}>
          {!isLogin && <FormField label="Имя" placeholder="Ваше имя" />}
          <FormField label="Логин или email" placeholder="example@mail.com" />
          <FormField label="Пароль" placeholder="Введите пароль" type="password" />
          {!isLogin && <FormField label="Повторите пароль" placeholder="Повторите пароль" type="password" />}

          {!isLogin && (
            <label className="checkRow">
              <input type="checkbox" />
              <span>Я согласен с политикой конфиденциальности и обработкой персональных данных.</span>
            </label>
          )}

          <Button className="full">{isLogin ? 'Войти' : 'Зарегистрироваться'}</Button>

          <div className="authSwitch">
            {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
            <button type="button" onClick={() => navigate(isLogin ? '/register' : '/login')}>
              {isLogin ? 'Регистрация' : 'Вход'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
