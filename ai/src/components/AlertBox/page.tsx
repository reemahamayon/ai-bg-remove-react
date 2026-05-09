interface AlertBoxProps {
  message: string;
  type: "success" | "error" | "info";
}

export default function AlertBox({ message, type }: AlertBoxProps) {
  return (
    <div className={`alert-box alert-${type}`}>
      {message}
    </div>
  );
}