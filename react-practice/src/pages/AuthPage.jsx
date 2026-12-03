import { useState } from "react";
import { useNavigate } from "react-router";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

function AuthPage({ register = false }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [canResendVerification, setCanResendVerification] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setCanResendVerification(false);

    if (register && password !== confirmPassword) {
      setError("Пароли не совпадают.");
      return;
    }

    setSubmitting(true);

    try {
      if (register) {
        const { user } = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );
        try {
          await sendEmailVerification(user);
        } finally {
          await signOut(auth);
        }
        setMessage(
          "Письмо для подтверждения отправлено на почту. Откройте письмо и перейдите по ссылке.",
        );
      } else {
        const { user } = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );

        await user.reload();
        if (!user.emailVerified) {
          await signOut(auth);
          setCanResendVerification(true);
          setError(
            "Подтвердите адрес электронной почты по ссылке из письма.",
          );
          return;
        }

        navigate("/");
      }
    } catch (err) {
      const messages = {
        "auth/email-already-in-use": "Этот адрес электронной почты уже зарегистрирован.",
        "auth/invalid-credential": "Неверный адрес или пароль.",
        "auth/invalid-email": "Введите корректный адрес электронной почты.",
        "auth/weak-password": "Пароль должен содержать не менее 6 символов.",
        "auth/too-many-requests": "Слишком много попыток. Повторите позже.",
        "auth/operation-not-allowed":
          "В Firebase не включён вход по электронной почте и паролю.",
        "auth/network-request-failed":
          "Не удалось подключиться к Firebase. Проверьте интернет.",
      };
      if (register && err.code === "auth/email-already-in-use") {
        setCanResendVerification(true);
      }
      setError(
        messages[err.code] ||
          `Не удалось выполнить запрос Firebase (${err.code || "неизвестная ошибка"}).`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const { user } = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      if (user.emailVerified) {
        await signOut(auth);
        setCanResendVerification(false);
        setMessage("Адрес уже подтверждён. Теперь войдите в аккаунт.");
        return;
      }

      try {
        await sendEmailVerification(user);
      } finally {
        await signOut(auth);
      }
      setMessage(
        "Письмо отправлено повторно. Проверьте входящие и папку «Спам»; для подтверждения перейдите по ссылке в письме.",
      );
      setCanResendVerification(false);
    } catch (err) {
      const messages = {
        "auth/invalid-credential": "Неверный адрес или пароль.",
        "auth/too-many-requests": "Слишком много попыток. Повторите позже.",
        "auth/network-request-failed":
          "Не удалось подключиться к Firebase. Проверьте интернет.",
      };
      setError(
        messages[err.code] ||
          `Не удалось отправить письмо (${err.code || "неизвестная ошибка"}).`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-6 text-3xl font-semibold">
        {register ? "Регистрация" : "Вход"}
      </h1>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {message && (
        <p className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </p>
      )}

      {register && (
        <p className="mb-4 text-sm text-gray-600">
          На почту придёт письмо со ссылкой для подтверждения, не цифровой код.
        </p>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-gray-700">
          Электронная почта
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
            autoComplete={register ? "new-password" : "current-password"}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        {register && (
          <label className="block text-sm font-medium text-gray-700">
            Повторите пароль
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              aria-invalid={
                confirmPassword.length > 0 && password !== confirmPassword
              }
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </label>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-emerald-800 px-4 py-2 font-medium text-white disabled:opacity-60"
        >
          {submitting
            ? "Подождите..."
            : register
              ? "Зарегистрироваться"
              : "Войти"}
        </button>
      </form>

      {canResendVerification && (
        <button
          type="button"
          onClick={handleResendVerification}
          disabled={submitting || !email || !password}
          className="mt-4 block text-sm text-emerald-800 hover:underline disabled:opacity-60"
        >
          Отправить письмо подтверждения ещё раз
        </button>
      )}

      <button
        type="button"
        onClick={() => navigate(register ? "/login" : "/register")}
        className="mt-4 text-sm text-emerald-800 hover:underline"
      >
        {register
          ? "Уже есть аккаунт? Войти"
          : "Нет аккаунта? Зарегистрироваться"}
      </button>
    </section>
  );
}

export default AuthPage;
