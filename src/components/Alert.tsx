type AlertProps = {
  className: string,
  message: string,
};

const Alert = ({ className, message }: AlertProps) => {
  return (
    <div className={`alert alert-${className}`} role="alert">
      {message}
    </div>
  );
};

export default Alert;
