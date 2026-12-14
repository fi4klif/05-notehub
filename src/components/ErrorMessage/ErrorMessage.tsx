import css from './ErrorMessage.module.css';

export interface ErrorMessageProps {
  message?: string;
}

function ErrorMessage({
  message = 'Failed to load notes. Please try again.',
}: ErrorMessageProps) {
  return <p className={css.error}>{message}</p>;
}

export default ErrorMessage;
