interface AlertProps {
  message: string;
  type?: 'error' | 'success';
  onClose: () => void;
}

export default function Alert({ message, type = 'error', onClose }: AlertProps) {
  if (!message) return null;
  return (
    <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-2xl shadow-lg text-white text-sm flex items-center gap-3 ${
      type === 'error' ? 'bg-red-500' : 'bg-green-500'
    }`}>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 font-bold">&times;</button>
    </div>
  );
}
