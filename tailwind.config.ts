/** @type {import('tailwindcss').Config} */
const { nextui } = require("@nextui-org/react");
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          sm: "576px",
          md: "768px",
          lg: "992px",
          xl: "1200px",
          "2xl": "1400px",
        },
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        btn: {
          background: "hsl(var(--btn-background))",
          "background-hover": "hsl(var(--btn-background-hover))",
        },
        primary: '#A88DF6',
        secondary: '#003061',
        whiteblur: {
          100: '#FFFFFF1A'
        },
        teal: {
          400: '#C0BFF3',
          500:'#B589F7',
          600: '#CABCF6',
          700: '#00BFA5',
          800: '#4A4383',
          900: '#A88DF6'
        },
        black: {
          400: '#18191D',
          500: '#141414',
          600: '#252525',
          800: '#1C1C1C',
          900: '#000000',
          700: '#1F1F1F'
        },
        ash: {
          100: '#D1D1D1',
          300: '#ECECEC',
          200: '#FEFEFE',
          400: '#5D5D5D',
          500: '#DADADA',
          600: '#F2F2F2',
          700: '#F1F1F1',
          900: '#424249'
        },
        gray: {
          100: '#EDEDED',
          150: '#EAEAEA',
          200: '#7D7D7D',
          250: '#F2F4F4',
          300: '#D5D5D570',
          350: '#666666',
          400: '#5C5C5C',
          450: '#616973',
          500: '#D9D9D9',
          550: '#6A6F73',
          600: '#383838',
          650: '#6D6D6D',
          700: '#6C6C6C',
          800: '#ACACAC',
          900: '#5F6577',
          950: '#E2E2E2',
          1000: '#D4D4D4',
          1100: '#1C1C1C'

        },
        Blue: {
          100: '#E4F0FB',
          200: '#273372',
          300: '#EBF2FD',
          400: '#89C4F0',
          500: '#C0DEF7'
        },
        yellow: {
          100: '#FFE27C',
          200: ' #FEEFD8',
          300: '#FFF6ED'
        },
        beige: {
          100: '#FDF6EB'
        },
        orange: {
          100: '#F04706',
        },
        pink: {
          100: '#F48FB1'
        },
        purple: {
          50: '#F1F3FC',
          100: '#F3EEFC',
          150: '#B096EF',
          200: '#FCEEF8',
          250: '#E1DAFA',
          300: '#A28FF4',
          350: '#4C36A1',
          400: '#4C4486',
          450: '#995BF1',
          500: '#C4B1F9',
          550: '#C0BFF3',
          600: '#EFEAFD',
          700: '#F6F4FE',
          800: '#8743E4',
          900: '#ECECFB'
        },
        green: {
          100: '#F2FCEE',
          200: '#B8FF9C',
          300: '#71B775'
        },
        alabaster: {
          '50': '#fafafa',
          '100': '#efefef',
          '200': '#dcdcdc',
          '300': '#bdbdbd',
          '400': '#989898',
          '500': '#7c7c7c',
          '600': '#656565',
          '700': '#525252',
          '800': '#464646',
          '900': '#3d3d3d',
          '950': '#292929',
        },
        bermuda: {
          '50': '#f0fdf9',
          '100': '#cef9ec',
          '200': '#9cf3da',
          '300': '#63e5c4',
          '400': '#33ceac',
          '500': '#1ab292',
          '600': '#128f78',
          '700': '#137262',
          '800': '#145b50',
          '900': '#154c43',
          '950': '#062d29',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #4C4486 0%, #121020 100%)',
      },
      fontFamily: {
        sans: ["poppins"],
        serif: ["sans-serif"],
        body: ["Poppins", "sans-serif"],
        awesome: ["FontAwesome"],
        "awesome-5-free": ["Font Awesome\\ 5 Free"],
      },
      fontSize: {
        "3xs": ["0.5rem", { lineHeight: "1rem" }],
        xxs: ["0.65rem", { lineHeight: "1rem" }],
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.5rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        normal: ["1rem", { lineHeight: "2rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "3.125rem" }],
        "5xl": ["3rem", { lineHeight: "4rem" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
        "7xl": ["4rem", { lineHeight: "5.5rem" }],
        "8xl": ["5rem", { lineHeight: "1" }],
        "9xl": ["6rem", { lineHeight: "1" }],
        "10xl": ["8rem", { lineHeight: "1" }],
        "size-banner-calculate": ["calc(1.625rem+4.5vw)"],
      },
      fontWeight: {
        thin: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },
      content: {
        'link': 'url("/images/check-mark.png")',
      },
    },
  },
  screens: {
    sm: "576px",
    "sm-max": { max: "576px" },
    md: "768px",
    "md-max": { max: "768px" },
    lg: "992px",
    "lg-max": { max: "992px" },
    xl: "1200px",
    "xl-max": { max: "1200px" },
    "2xl": "1400px",
    "2xl-max": { max: "1320px" },
    // "3xl": "1600px",
    // "3xl-max": { max: "1600px" },
  },
  plugins: [nextui()],
};
