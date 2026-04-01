import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

/* ✅ ICONS */
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { HiDocumentDownload, HiMail } from "react-icons/hi";
import { FaPython, FaDatabase, FaRobot } from "react-icons/fa";
import { SiPandas, SiScikitlearn, SiTensorflow } from "react-icons/si";

/* 🌍 PLANET */
function Planet({ position, texturePath, label, onClick }) {
  const meshRef = useRef();
  const texture = useLoader(THREE.TextureLoader, texturePath);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} onClick={onClick}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      <Text position={[0, 1.6, 0]} fontSize={0.4} color="white">
        {label}
      </Text>
    </group>
  );
}

/* 🎥 CAMERA (CINEMATIC) */
function CameraController({ target }) {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (target) {
      const targetPos = new THREE.Vector3(
        target[0],
        target[1] + 2,
        target[2] + 4
      );

      camera.position.lerp(targetPos, 0.05);
      camera.lookAt(target[0], target[1], target[2]);
    } else {
      camera.position.set(
        Math.sin(t * 0.2) * 7,
        2,
        Math.cos(t * 0.2) * 7
      );

      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

/* 🚀 MAIN */
export default function App() {
  const [target, setTarget] = useState(null);
  const [active, setActive] = useState(null);
  const glassCard = {
  width: "90px",
  height: "90px",
  borderRadius: "20px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",

  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",

  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 8px 25px rgba(0,0,0,0.4)",

  color: "white",
  fontSize: "12px",
  fontWeight: "500",

  transition: "0.3s",
  cursor: "pointer",
};
const glassIcon = {
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",

  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.4)",

  transition: "0.3s",
  cursor: "pointer",
};
const projectCard = {
  display: "flex",
  gap: "15px",
  padding: "15px",
  borderRadius: "15px",

  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",

  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
};

const projectImage = {
  width: "80px",
  height: "80px",
  borderRadius: "10px",
  objectFit: "cover",
};

const hoverIn = (e, color) => {
  e.currentTarget.style.transform = "scale(1.1)";
  e.currentTarget.style.boxShadow = `0 0 25px ${color}`;
};

const hoverOut = (e) => {
  e.currentTarget.style.transform = "scale(1)";
  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.4)";
};

  /* 🚀 STATES */
  const [showWelcome, setShowWelcome] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [showGoodbye, setShowGoodbye] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  /* ⏳ WELCOME + TYPING */
  useEffect(() => {
  const audio = new Audio("/welcome.mp3");
  audio.volume = 0.3;
  audio.play().catch(() => {}); // prevent crash

    const text = "Welcome to Anantha Reddy's Portfolio 🚀";
    let i = 0;

    const typing = setInterval(() => {
      setTypedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(typing);
    }, 50);

    setTimeout(() => {
      setShowWelcome(false);
    }, 3500);

    return () => clearInterval(typing);
  }, []);

  /* 👋 EXIT MESSAGE */
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
  
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  /* 🚪 EXIT INTENT FIXED */
  useEffect(() => {
  const handleExitIntent = (e) => {
    if (e.clientY <= 0) {
      setShowGoodbye(true); // ✅ SHOW MESSAGE HERE
    }
  };

  window.addEventListener("mouseout", handleExitIntent);

  return () =>
    window.removeEventListener("mouseout", handleExitIntent);
}, []);
/* 🚪 EXIT INTENT FIXED */
useEffect(() => {
  const handleExitIntent = (e) => {
    if (e.clientY <= 0) {
      setShowExitConfirm(true);
    }
  };

  window.addEventListener("mouseout", handleExitIntent);

  return () =>
    window.removeEventListener("mouseout", handleExitIntent);
}, []);

/* ✅ AUTO HIDE GOODBYE MESSAGE */
useEffect(() => {
  if (showGoodbye) {
    setTimeout(() => setShowGoodbye(false), 2000);
  }
}, [showGoodbye]);
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "black",
        transition: "all 0.8s ease-in-out",
      }}
    >
      {/* 🚀 WELCOME SCREEN */}
      {showWelcome && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "black",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "26px",
            zIndex: 10,
          }}
        >
          <h1>{typedText}</h1>
          <p style={{ marginTop: "10px", opacity: 0.7 }}>
            Data Science Portfolio
          </p>
        </div>
      )}

      {/* 🧑‍💻 TOP LEFT */}
      <div style={{ position: "absolute", top: 20, left: 20, color: "white" }}>
        <h2>Anantha Reddy Gorla</h2>
        <p>Junior Data Scientist</p>
      </div>

      {/* 🌌 3D */}
      <Canvas camera={{ position: [0, 2, 7] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />
        <Stars />

        <Planet
          position={[0, 0, 0]}
          texturePath="/earth.jpg"
          label="About"
          onClick={() => {
            setTarget([0, 0, 0]);
            setActive("About");
          }}
        />

        <Planet
          position={[4, 0, -2]}
          texturePath="/mars.jpg"
          label="Projects"
          onClick={() => {
            setTarget([4, 0, -2]);
            setActive("Projects");
          }}
        />

        <Planet
          position={[-4, 0, -2]}
          texturePath="/jupiter.jpg"
          label="Skills"
          onClick={() => {
            setTarget([-4, 0, -2]);
            setActive("Skills");
          }}
        />

        <CameraController target={target} />
        <OrbitControls enableZoom={false} />
      </Canvas>

      {/* 📦 UI PANEL */}
      {active && (
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            backdropFilter: "blur(14px)",
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.18)",
            padding: "22px",
            borderRadius: "18px",
            color: "white",
            width: "440px",
            maxHeight: "360px",
            overflowY: "auto",
          }}
        >
          <button onClick={() => setActive(null)}>✕</button>

          {/* ABOUT */}
          {active === "About" && (
            <>
              <h2>About Me</h2>
              <p>
                Aspiring Data Scientist with strong foundations in data analysis,
                machine learning, and deep learning. Experienced in building
                end-to-end ML solutions.
              </p>

              <p style={{ marginTop: "10px", color: "#38bdf8" }}>
                Connect
              </p>

              <div style={{ marginTop: "15px", display: "flex", gap: "15px" }}>

  {/* Resume */}
  <a
    href="/Data Science - Resume - Anantha Reddy.pdf"
    download
    style={glassIcon}
    onMouseEnter={(e) => hoverIn(e, "#38bdf8")}
    onMouseLeave={hoverOut}
  >
    <HiDocumentDownload size={22} color="#38bdf8" />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/anantha23/"
    target="_blank"
    style={glassIcon}
    onMouseEnter={(e) => hoverIn(e, "#0A66C2")}
    onMouseLeave={hoverOut}
  >
    <FaLinkedin size={22} color="#0A66C2" />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/anantha223"
    target="_blank"
    style={glassIcon}
    onMouseEnter={(e) => hoverIn(e, "#ffffff")}
    onMouseLeave={hoverOut}
  >
    <FaGithub size={22} color="#ffffff" />
  </a>

  {/* WhatsApp */}
  <a
    href="https://wa.me/916309576840"
    target="_blank"
    style={glassIcon}
    onMouseEnter={(e) => hoverIn(e, "#25D366")}
    onMouseLeave={hoverOut}
  >
    <FaWhatsapp size={22} color="#25D366" />
  </a>

  {/* Email */}
  <a
    href="mailto:ananthareddy725@gmail.com"
    style={glassIcon}
    onMouseEnter={(e) => hoverIn(e, "#EA4335")}
    onMouseLeave={hoverOut}
  >
    <HiMail size={24} color="#EA4335" />
  </a>

</div>
            </>
          )}

          {/* PROJECTS */}
          {active === "Projects" && (
  <>
    <h2>Projects</h2>

    <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "10px" }}>

      {/* 🔹 PROJECT 1 */}
      <div style={projectCard}>
        <img src="/Project1.png" alt="Project 1" style={projectImage} />
        <div>
          <b>Stock-Price-Forecasting-using-ARIMA-SARIMA</b>
          <p>
            Time series model using ARIMA & SARIMA for stock forecasting.
            Achieved reliable short-term predictions using trend & seasonality.
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            {/* GitHub */}
            <a
              href="https://github.com/anantha223/Stock-Price-Forecasting-using-ARIMA-SARIMA"
              target="_blank"
              style={glassIcon}
              onMouseEnter={(e) => hoverIn(e, "#ffffff")}
              onMouseLeave={hoverOut}
            >
              <FaGithub size={20} color="#ffffff" />
            </a>

          </div>
        </div>
      </div>

      {/* 🔹 PROJECT 2 */}
      <div style={projectCard}>
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71" alt="Customer Segmentation" style={projectImage} />
        <div>
          <b>Customer-Segmentation-using-K-Means</b>
          <p>
            Used K-Means clustering to segment customers based on behavior.
            Helps in targeted marketing & insights.
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <a
              href="https://github.com/anantha223/Customer-Segmentation-using-K-Means"
              target="_blank"
              style={glassIcon}
              onMouseEnter={(e) => hoverIn(e, "#ffffff")}
              onMouseLeave={hoverOut}
            >
              <FaGithub size={20} color="#ffffff" />
            </a>

            
          </div>
        </div>
      </div>

      {/* 🔹 PROJECT 3 */}
      <div style={projectCard}>
        <img src="/Project3.png" alt="Project 1" style={projectImage} />
      

        <div>
          <b>Dog-vs-Cat-Image-Classification</b>
          <p>
            Built CNN deep learning model for image classification.
            Achieved good accuracy in detecting cats vs dogs.
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <a
              href="https://github.com/anantha223/-Dog-vs-Cat-Image-Classification-using-Deep-Learning"
              target="_blank"
              style={glassIcon}
              onMouseEnter={(e) => hoverIn(e, "#ffffff")}
              onMouseLeave={hoverOut}
            >
              <FaGithub size={20} color="#ffffff" />
            </a>

          </div>
        </div>
      </div>

    </div>
  </>
)}
          {/* SKILLS */}
          {active === "Skills" && (
            <>
              <h2>Skills</h2>

              <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", marginTop: "15px" }}>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#3776AB")}
    onMouseLeave={hoverOut}
  >
    <FaPython size={28} color="#3776AB" />
    <span>Python</span>
  </div>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#4479A1")}
    onMouseLeave={hoverOut}
  >
    <FaDatabase size={28} color="#4479A1" />
    <span>SQL</span>
  </div>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#150458")}
    onMouseLeave={hoverOut}
  >
    <SiPandas size={28} color="#150458" />
    <span>EDA</span>
  </div>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#00A86B")}
    onMouseLeave={hoverOut}
  >
    <FaRobot size={28} color="#00A86B" />
    <span>Feature Eng</span>
  </div>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#F7931E")}
    onMouseLeave={hoverOut}
  >
    <SiScikitlearn size={28} color="#F7931E" />
    <span>ML</span>
  </div>

  <div
    style={glassCard}
    onMouseEnter={(e) => hoverIn(e, "#FF6F00")}
    onMouseLeave={hoverOut}
  >
    <SiTensorflow size={28} color="#FF6F00" />
    <span>DL</span>
  </div>

</div>
            </>
          )}
        </div>
      )}

      {/* 👋 GOODBYE FIX */}
      {showGoodbye && (
  <div
    style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "linear-gradient(135deg, #38bdf8, #a78bfa, #f472b6)",
      color: "white",
      padding: "25px 40px",
      borderRadius: "18px",
      textAlign: "center",
      zIndex: 9999,
    }}
  >
    🙏 Thank you for visiting my portfolio. <br />
    Looking forward to opportunities to contribute. 🚀
  </div>
)}
    </div>
  );
}