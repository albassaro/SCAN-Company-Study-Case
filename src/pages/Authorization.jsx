import {ErrorMessage, Field, Form, Formik} from "formik";
import React from "react";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router";
import {loginUser} from '../redux/slices/user/user.slice.jsx'
import {getAuthErrorMessage} from '../redux/utils/errorMessagesHelper.jsx'
import global from "../styles/globalStyles.module.scss";
import auth from "../styles/pages/autorization.module.scss";

function Authorization() {
  // ПОДКЛЮЧЕНИЕ DISPATCH И NAVIGATION
  const dispatch = useDispatch();
  const navigate = useNavigate();


  // ПОЛУЧЕНИЕ НУЖНЫХ СОСТОЯНИЙ ИЗ STORE
  const authError = useSelector(state => state.user.errors.auth)
  const isSubmitting = useSelector(state => state.user.formSubmitClicked)


  // ПЕРЕМЕННАЯ С ОШИБКАМИ ОТ СЕРВЕРА ЛИБО КАСТОМНЫХ (ЕСЛИ ОТ СЕРВЕРА НИЧЕГО
  // НЕ ПРИШЛО) В ЗАВИСИМОСТИ ОТ КОДА
  const authErrorText = getAuthErrorMessage(authError)



  // ВАЛИДАЦИЯ ПОЧТЫ/ТЕЛЕФОНА
  function validateLogin(value) {
    let error;
    if (!value) {
      error = "Введите логин";
    } else if (value.includes('@')) {
      if ((!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value))) {
        error = "Неверный формат электронной почты";
      }
    } else if (value.includes('+') || value.includes('(') || value.includes(')') || /^\d+$/i.test(value)) {
      if (!/^\+?[78][-\(]?\d{3}\)?-?\d{3}-?\d{2}-?\d{2}$/i.test(value)) {
        error = "Неверный телефонный номер";
      }
    }
    return error;
  }
  // ВАЛИДАЦИЯ ПАРОЛЯ
  function validatePassword(value) {
    let error;
    if (!value) {
      error = "Введите пароль";
    }
    return error;
  }
  // ОПРАВКА ЗАПРОСА НА ВХОД ЕСЛИ ВАЛИДАЦИЯ ПРОЙДЕНА
  async function onSubmit(values) {
    try {
      await dispatch(loginUser(values)).unwrap()
      navigate('/search')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className={`${global.wrapper} ${auth.container}`}>
      <div className={auth.info}>
        <h1>Для оформления подписки на тариф, необходимо авторизоваться.</h1>
      </div>
      <div className={auth.info_image}>
        <img
          src="./assets/images/Authorization-characters-image.svg"
          alt=""
        />
      </div>
      <div className={auth.form_container}>
        <img
          className={auth.form_img}
          src="./assets/icons/Autorization-lock-icon.svg"
          alt=""
        />

        <Formik
          initialValues={{login: "", password: ""}}
          onSubmit={onSubmit}
        >

          <Form className={auth.form}>
            <div className={auth.header}>
              <p>Войти</p>
              <p>Зарегистрироваться</p>
            </div>
            <div className={auth.fields}>
              <label htmlFor="login">Логин или номер телефона:</label>
              <Field
                name="login"
                type="text"
                validate={validateLogin}
                className={auth.fields_input}
              />
              <ErrorMessage
                component="span"
                name="login"
                className={auth.errorMessage}
              />
              <label htmlFor="password">Пароль:</label>
              <Field
                name="password"
                type="password"
                autoComplete="off"
                validate={validatePassword}
                className={auth.fields_input}
              />
              <ErrorMessage
                component="span"
                name="password"
                className={auth.errorMessage}
              />
              {authError && (
                  <p className={auth.errorMessage}>
                    {authErrorText}
                  </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className={auth.buttonSubmit}
              >
                Войти
              </button>
            </div>
            <div className={auth.links}>
              <a>Восстановить пароль</a>
              <p>Войти через:</p>
              <div className={auth.links_buttons}>
                <button disabled>
                  <img
                    src="./assets/Authorization-form-button1.svg"
                    alt=""
                  />
                </button>
                <button disabled>
                  <img
                    src="./assets/Authorization-form-button2.svg"
                    alt=""
                  />
                </button>
                <button disabled>
                  <img
                    src="./assets/Authorization-form-button3.svg"
                    alt=""
                  />
                </button>
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default Authorization;
