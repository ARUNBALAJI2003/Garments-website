export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        maroon: {
          950: "#1a0307",
          900: "#27060b",
          800: "#3a0911",
          700: "#55101b",
          600: "#741b28",
          500: "#9a2638"
        },
        cream: {
          50: "#fdf8f2",
          100: "#f5ede0",
          200: "#ede3d3",
          300: "#e4d5c0"
        },
        royal: {
          gold: "#c59a45",
          deepGold: "#8b6422",
          lightGold: "#e6c97a",
          ivory: "#fff8e9",
          pearl: "#f4ead7",
          ink: "#18100d",
          champagne: "#f7e7c4"
        }
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        crest: ["Cinzel", "serif"],
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(197, 154, 69, 0.22)",
        velvet: "0 26px 80px rgba(39, 6, 11, 0.35)",
        royal: "0 30px 90px rgba(197, 154, 69, 0.35)",
        deep: "0 40px 100px rgba(26, 3, 7, 0.5)"
      },
      animation: {
        "shimmer": "shimmer 3s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "shine": "shine 2.5s ease-in-out infinite"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 }
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(40px)" },
          to: { opacity: 1, transform: "translateY(0)" }
        },
        pulseSlow: {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        shine: {
          "0%": { transform: "translateX(-100%) skewX(-12deg)" },
          "100%": { transform: "translateX(200%) skewX(-12deg)" }
        }
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #c59a45 0%, #e6c97a 50%, #c59a45 100%)",
        "maroon-gradient": "linear-gradient(135deg, #27060b 0%, #55101b 50%, #27060b 100%)",
        "cream-gradient": "linear-gradient(135deg, #f5ede0 0%, #ede3d3 50%, #f5ede0 100%)",
        "ornate": "radial-gradient(circle at 1px 1px, rgba(197,154,69,0.15) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};
