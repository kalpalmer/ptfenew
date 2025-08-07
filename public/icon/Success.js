export default function SuccessIcon({
  className = "",
  width = 24,
  height = 24,
  color = "#000F46",
}) {
  return (
    <svg
      width="140"
      height="140"
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_3387_64807)">
        <path
          d="M70 110C97.6142 110 120 87.6142 120 60C120 32.3858 97.6142 10 70 10C42.3858 10 20 32.3858 20 60C20 87.6142 42.3858 110 70 110Z"
          fill="#00C851"
        />
      </g>
      <path
        d="M90.89 44.2101L68.15 75.7401C67.8347 76.184 67.416 76.5444 66.93 76.7901C66.4462 77.04 65.9095 77.1704 65.365 77.1704C64.8204 77.1704 64.2838 77.04 63.8 76.7901C63.313 76.5418 62.8916 76.1821 62.57 75.7401L49.11 57.0801C49.019 56.9506 48.9651 56.7987 48.954 56.6408C48.943 56.483 48.9752 56.3251 49.0472 56.1841C49.1192 56.0432 49.2283 55.9246 49.3627 55.8411C49.4971 55.7575 49.6517 55.7122 49.81 55.7101H54.87C55.4171 55.7071 55.9568 55.8354 56.4441 56.0843C56.9313 56.3331 57.3517 56.6951 57.67 57.1401L65.36 67.8101L82.36 44.2701C82.6795 43.8257 83.1 43.4635 83.5867 43.2131C84.0735 42.9628 84.6127 42.8315 85.16 42.8301H90.22C90.3773 42.8363 90.53 42.8851 90.6618 42.9713C90.7936 43.0575 90.8995 43.1778 90.9683 43.3194C91.037 43.4611 91.0661 43.6187 91.0523 43.7756C91.0385 43.9324 90.9824 44.0826 90.89 44.2101Z"
        fill="white"
      />
      <defs>
        <filter
          id="filter0_d_3387_64807"
          x="0"
          y="0"
          width="140"
          height="140"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="10" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0.784314 0 0 0 0 0.317647 0 0 0 0.5 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_3387_64807"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_3387_64807"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
}
