interface ButtonComponentProps {
  text: string;
  handleRedirect: () => void;
  handleBack: () => void;
}

const ButtonComponent = ({
  text,
  handleRedirect,
  handleBack,
}: ButtonComponentProps) => {
  return (
    <div className='flex flex-row gap-2'>
      <button
        onClick={handleRedirect}
        className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
      >
        {text}
      </button>
      <button
        className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
        onClick={handleBack}
      >
        Головне меню
      </button>
    </div>
  );
};

export default ButtonComponent;
