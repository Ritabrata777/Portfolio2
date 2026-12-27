import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-fa-solid:paw",
    md: [
      {
        id: "about-me",
        title: "About Me",
        file: "markdown/about-me.md",
        icon: "i-la:dragon",
        excerpt: "ECE undergraduate building practical products across blockchain, AI, and embedded systems."
      },
      {
        id: "experience-snapshot",
        title: "Experience Snapshot",
        file: "markdown/experience-snapshot.md",
        icon: "i-carbon:user-avatar-filled-alt",
        excerpt: "Ambassador work, freelance creative projects, and technical communities."
      },
      {
        id: "about-site",
        title: "About This Portfolio",
        file: "markdown/about-site.md",
        icon: "i-octicon:browser",
        excerpt: "Why the site now feels like a macOS desktop instead of a regular portfolio page."
      }
    ]
  },
  {
    id: "flagship",
    title: "Flagship",
    icon: "i-heroicons-solid:fire",
    md: [
      {
        id: "medichain",
        title: "MediChain",
        file: "markdown/projects/medichain.md",
        icon: "i-heroicons-solid:fire",
        excerpt: "Blockchain telemedicine access log.",
        link: "https://github.com/Ritabrata777/MediChain-main"
      },
      {
        id: "mimo-studio",
        title: "Mimo Studio",
        file: "markdown/projects/mimo-studio.md",
        icon: "i-heroicons-solid:fire",
        excerpt: "AI schematic studio in Rust.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "itms-prototype",
        title: "ITMS Prototype",
        file: "markdown/projects/itms-prototype.md",
        icon: "i-heroicons-solid:fire",
        excerpt: "Rail track monitoring MVP.",
        link: "https://github.com/Ritabrata777"
      }
    ]
  },
  {
    id: "software",
    title: "Software",
    icon: "i-carbon:code",
    md: [
      {
        id: "sw-medichain",
        title: "MediChain",
        file: "markdown/projects/medichain.md",
        icon: "i-carbon:code",
        excerpt: "Blockchain telemedicine access log.",
        link: "https://github.com/Ritabrata777/MediChain-main"
      },
      {
        id: "sw-civic-lens",
        title: "Civic Lens",
        file: "markdown/projects/civic-lens.md",
        icon: "i-carbon:code",
        excerpt: "AI grievance redressal with YOLO.",
        link: "https://github.com/Ritabrata777/Civic-Lens-"
      },
      {
        id: "sw-tollchain",
        title: "TollChain",
        file: "markdown/projects/tollchain.md",
        icon: "i-carbon:code",
        excerpt: "Privacy-aware blockchain tolling.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-medivault",
        title: "MediVault",
        file: "markdown/projects/medivault.md",
        icon: "i-carbon:code",
        excerpt: "Decentralized health records.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-freducation",
        title: "Freducation",
        file: "markdown/projects/freducation.md",
        icon: "i-carbon:code",
        excerpt: "Community academic library.",
        link: "https://github.com/Ritabrata777/Freducation"
      },
      {
        id: "sw-spectra-guard",
        title: "Spectra Guard",
        file: "markdown/projects/spectra-guard.md",
        icon: "i-carbon:code",
        excerpt: "FSOC PAT console.",
        link: "https://github.com/Ritabrata777/Spectra-Guard"
      },
      {
        id: "sw-mimo-studio",
        title: "Mimo Studio",
        file: "markdown/projects/mimo-studio.md",
        icon: "i-carbon:code",
        excerpt: "AI schematic studio in Rust.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-polaris-ice",
        title: "POLARIS-ICE",
        file: "markdown/projects/polaris-ice.md",
        icon: "i-carbon:code",
        excerpt: "Lunar ice detection.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-nafnet-sr",
        title: "NAFNet-SR",
        file: "markdown/projects/nafnet-sr.md",
        icon: "i-carbon:code",
        excerpt: "SEM restoration at 34.3 dB.",
        link: "https://github.com/Ritabrata777/NAFNet-SR"
      },
      {
        id: "sw-oasis",
        title: "O.A.S.I.S",
        file: "markdown/projects/oasis.md",
        icon: "i-carbon:code",
        excerpt: "RF spectrum RL simulator.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-gemini-animator",
        title: "Gemini Animator",
        file: "markdown/projects/gemini-animator.md",
        icon: "i-carbon:code",
        excerpt: "Prompt-to-animation for AE.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-cutpilot-ai",
        title: "CutPilot AI",
        file: "markdown/projects/cutpilot-ai.md",
        icon: "i-carbon:code",
        excerpt: "Premiere auto-edit panel.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-signal-analyzer",
        title: "Signal Analyzer",
        file: "markdown/projects/signal-analyzer.md",
        icon: "i-carbon:code",
        excerpt: "IQ/WAV signal intelligence.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "sw-brain-ai",
        title: "Brain.ai",
        file: "markdown/projects/brain-ai.md",
        icon: "i-carbon:code",
        excerpt: "Shared memory for coding agents.",
        link: "https://github.com/Ritabrata777/Brain.ai"
      },
      {
        id: "sw-better-tab",
        title: "BetterTab",
        file: "markdown/projects/better-tab.md",
        icon: "i-carbon:code",
        excerpt: "Calm Manifest V3 new-tab extension.",
        link: "https://github.com/Ritabrata777/Better-Tab"
      },
      {
        id: "sw-koto-holo",
        title: "Koto Holo",
        file: "markdown/projects/koto-holo.md",
        icon: "i-carbon:code",
        excerpt: "Paise-exact UPI expense splitter.",
        link: "https://github.com/Ritabrata777/koto-holo-app"
      },
      {
        id: "sw-civic-lens-apk",
        title: "CivicLens APK",
        file: "markdown/projects/civic-lens-apk.md",
        icon: "i-carbon:code",
        excerpt: "Android mobile app for CivicLens.",
        link: "https://github.com/Ritabrata777/Civic-Lens-apk"
      }
    ]
  },
  {
    id: "embedded",
    title: "Embedded",
    icon: "i-tabler:cpu",
    md: [
      {
        id: "em-health-monitor",
        title: "Health Monitor",
        file: "markdown/projects/ai-health-monitor.md",
        icon: "i-tabler:cpu",
        excerpt: "Multi-sensor screening prototype.",
        link: "https://github.com/Ritabrata777/AURA"
      },
      {
        id: "em-irrigation",
        title: "Smart Irrigation",
        file: "markdown/projects/smart-irrigation.md",
        icon: "i-tabler:cpu",
        excerpt: "Sensor-driven watering.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "em-fall-detection",
        title: "Fall Detection",
        file: "markdown/projects/fall-direction-detection.md",
        icon: "i-tabler:cpu",
        excerpt: "TinyML fall direction.",
        link: "https://github.com/Ritabrata777/Fall-Detection-Machine-Learning"
      },
      {
        id: "em-env-robot",
        title: "Env Robot",
        file: "markdown/projects/autonomous-environmental-robot.md",
        icon: "i-tabler:cpu",
        excerpt: "Self-navigating monitor.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "em-fan-control",
        title: "Fan Control",
        file: "markdown/projects/fan-speed-control.md",
        icon: "i-tabler:cpu",
        excerpt: "Temperature fan loop.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "em-secure-sensor",
        title: "Secure Sensor",
        file: "markdown/projects/secure-sensor.md",
        icon: "i-tabler:cpu",
        excerpt: "OTP IoT telemetry.",
        link: "https://github.com/Ritabrata777/HaloTrace"
      },
      {
        id: "em-tars",
        title: "TARS",
        file: "markdown/projects/tars.md",
        icon: "i-tabler:cpu",
        excerpt: "Embedded AI assistant robot.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "em-itms",
        title: "ITMS Prototype",
        file: "markdown/projects/itms-prototype.md",
        icon: "i-tabler:cpu",
        excerpt: "Rail track monitoring MVP.",
        link: "https://github.com/Ritabrata777"
      },
      {
        id: "em-kimo",
        title: "Kimo",
        file: "markdown/projects/kimo.md",
        icon: "i-tabler:cpu",
        excerpt: "ESP32-S3 pocket music player.",
        link: "https://github.com/Ritabrata777/Kimo"
      },
      {
        id: "em-riffvora",
        title: "RIFFVORA",
        file: "markdown/projects/riffvora.md",
        icon: "i-tabler:cpu",
        excerpt: "Analog distortion + PT2399 delay PCB.",
        link: "https://github.com/Ritabrata777/RIFFVORA"
      },
      {
        id: "em-async-fifo",
        title: "Async FIFO CDC",
        file: "markdown/projects/async-fifo-cdc.md",
        icon: "i-tabler:cpu",
        excerpt: "Dual-clock Gray-code Verilog FIFO.",
        link: "https://github.com/Ritabrata777/Async-FIFO-CDC"
      },
      {
        id: "em-systolic-array",
        title: "4×4 INT8 Systolic Array",
        file: "markdown/projects/systolic-array-4x4.md",
        icon: "i-tabler:cpu",
        excerpt: "Output-stationary Verilog matrix MAC.",
        link: "https://github.com/Ritabrata777/4x4-INT8-Systolic-Array"
      },
      {
        id: "em-alu-8bit",
        title: "8-Bit Combinational ALU",
        file: "markdown/projects/alu-8bit.md",
        icon: "i-tabler:cpu",
        excerpt: "Latch-free 8-op Verilog-2001 ALU.",
        link: "https://github.com/Ritabrata777/8-Bit-Combinational-ALU-"
      },
      {
        id: "em-nbit-adder",
        title: "N-Bit Adder/Subtractor",
        file: "markdown/projects/nbit-adder-subtractor.md",
        icon: "i-tabler:cpu",
        excerpt: "Parameterized 4/8/16/32-bit RTL.",
        link: "https://github.com/Ritabrata777/Parameterized-N-Bit-Adder-Subtractor"
      },
      {
        id: "em-full-adder",
        title: "1-Bit Full Adder",
        file: "markdown/projects/full-adder-verilog.md",
        icon: "i-tabler:cpu",
        excerpt: "Dataflow & gate-level Verilog RTL.",
        link: "https://github.com/Ritabrata777/full-adder-verilog"
      }
    ]
  },
  {
    id: "research",
    title: "Research",
    icon: "i-ri:flask-fill",
    md: [
      {
        id: "rs-can-u-hear-me",
        title: "can u hear me?",
        file: "markdown/projects/can-u-hear-me.md",
        icon: "i-ri:flask-fill",
        excerpt: "Protocol CUHM 0.1 · 50 ms temporal summary & carrier disclosure study.",
        link: "https://github.com/Ritabrata777/Can-u-hear-me-"
      }
    ]
  },
  {
    id: "credentials",
    title: "Credentials",
    icon: "i-ri:newspaper-fill",
    md: [
      {
        id: "certification-tracks",
        title: "Certification Tracks",
        file: "markdown/certification-tracks.md",
        icon: "i-ri:newspaper-fill",
        excerpt: "The credential stack behind the current focus areas.",
        link: "https://www.linkedin.com/in/ritabrata-majumdar-764b81332"
      }
    ]
  }
];

export default bear;
