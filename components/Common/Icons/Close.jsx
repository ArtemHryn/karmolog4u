const CLose = ({ styled }) => {
  return (
    <svg aria-label="Close"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="currentColor"
      className={`${styled ? styled : ""}`}
    >
      <g>
        <path d="M24 1.414 22.586 0 12 10.586 1.414 0 0 1.414 10.586 12 0 22.586 1.414 24 12 13.414 22.586 24 24 22.586 13.414 12 24 1.414Z" />
      </g>
      <defs>
        <clipPath>
          <path fill="#fff" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default CLose;
