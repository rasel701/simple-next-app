"use client";

const Button = () => {
  return (
    <div>
      <button
        onClick={() => alert("Button is click here")}
        className="px-5 py-2 bg-blue-600 my-5 rounded-lg cursor-pointer"
      >
        Click here
      </button>
    </div>
  );
};

export default Button;
