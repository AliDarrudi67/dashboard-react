const Error = ({ message }) => {
  if (!message) return null;

  return (
    <p className="mt-3 flex items-center gap-1 text-xs text-red-500">
      <svg
        className="w-4 h-4 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 9v4m0 4h.01M10.3 3.86l-8.1 14A2 2 0 004 21h16a2 2 0 001.8-3.14l-8.1-14a2 2 0 00-3.4 0z"
        />
      </svg>
      {message}
    </p>
  );
};

export default Error;
