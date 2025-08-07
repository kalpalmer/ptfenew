module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./libs/**/*.{js,ts,jsx,tsx}", // Add this if your components are inside the `libs` directory
  ],
  theme: {
    fontFamily: {
      sans: ['"DM Sans"', "serif"],
    },
    extend: {
      boxShadow: {
        '400': '0 4px 6px rgba(24, 39, 75, 0.08)',
        'blue': 'rgba(64, 114, 214, 0.6)',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "custom-gradient": "linear-gradient(to right, #BBB193, #BFB598)",
        "custom-gradient-1":
          "linear-gradient(to bottom, #000000, #32303099 60%, #32303099 60%, #000000)",
        "custom-gradient-2":
          "linear-gradient(270deg, #272526 66.36%, #494949 142.07%);",
        "custom-gradient-3":
          "linear-gradient(90deg, #000 22%, #999 52%, #000 81%);",
        "custom-gradient-4": "linear-gradient(to top, #191717, #000000)",
        "custom-gradient-5": "linear-gradient(to bottom, #111010, #000000)",
      },
      colors: {
        redsy: {
          1: "#A21D21",
          2: "#EFA4A6",
          3: "#701417",
        },
        blacksy: {
          1: "#171717",
          2: "#232323",
          3: "#3D3D3D",
          4: "#828282",
          5: "#7C7C7C",
        },
        graysy: {
          1: "#B8B8B8",
          2: "#E8E8E8",
          3: "#8D8D8D",
          4: "#F9F9F9",
          5: "#ECECEC",
          6: "#4B4B4B",
        },
      },
      width: {
        97: "29rem",
      },
      height: {
        97: "28rem",
      },
      aspectRatio: {
        "3/2": "3 / 2",
      },
    },
  },
  plugins: [],
};
