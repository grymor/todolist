import "./style.scss";
import LoginForm from '../../common/login-form'

export default function LoginPage() {
  return (
<div className="login-page">
  <div className="login-page__card">
    <h1 className="login-page__title">Login</h1>
    <LoginForm />
  </div>
</div>
  )
}
