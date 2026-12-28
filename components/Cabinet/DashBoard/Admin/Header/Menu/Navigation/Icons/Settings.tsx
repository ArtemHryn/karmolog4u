interface SettingsProps {
  styled?: string;
}

const Settings = ({ styled }: SettingsProps) => (
  <svg
    aria-label="Налаштування"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={styled}
  >
    <path
      d="M8.35 1.67h3.3l.48 2.02c.48.17.92.42 1.32.73l1.98-.65 1.65 2.86-1.5 1.44c.06.51.06 1.02 0 1.53l1.5 1.44-1.65 2.86-1.98-.65c-.4.31-.84.56-1.32.73l-.48 2.02h-3.3l-.48-2.02a5.8 5.8 0 0 1-1.32-.73l-1.98.65-1.65-2.86 1.5-1.44a6.4 6.4 0 0 1 0-1.53l-1.5-1.44 1.65-2.86 1.98.65c.4-.31.84-.56 1.32-.73l.48-2.02Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="10"
      cy="10"
      r="2.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

export default Settings;
