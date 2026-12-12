const ChatArrowGrow = ({ styled }) => {
  return (
    <svg aria-label="Chat Arrow Grow"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 86 86"
      fill="none"
      className={styled ? styled : ""}
    >
      <g clipPath="url(#clip0_3451_9633)">
        <path
          d="M7.16667 75.165V-0.0849609H0V75.165C0 78.0161 1.13259 80.7504 3.1486 82.7664C5.16462 84.7825 7.89892 85.915 10.75 85.915H86V78.7484H10.75C9.79964 78.7484 8.88821 78.3708 8.2162 77.6988C7.5442 77.0268 7.16667 76.1154 7.16667 75.165Z"
          fill="#101010"
        />
        <path
          d="M80.6249 14.2471H60.9166L70.9248 24.2553L55.5416 39.6386L48.3749 32.4719L22.5068 58.34L27.5916 63.4247L48.3928 42.6414L55.5595 49.8081L76.0096 29.358L85.9999 39.3304V19.6221C85.9999 18.1965 85.4336 16.8294 84.4256 15.8214C83.4176 14.8134 82.0505 14.2471 80.6249 14.2471Z"
          fill="#101010"
        />
      </g>
      <defs>
        <clipPath id="clip0_3451_9633">
          <rect width="86" height="86" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default ChatArrowGrow;
