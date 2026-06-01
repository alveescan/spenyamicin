import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const cuteGifs = [
  "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjVtNWR1aHRlM2F5d3JiMG5yaGR4c3Zod2U5OTg3YWxhaXlqeXB1ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MDJ9IbxxvDUQM/giphy.gif",
  "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWdqcG5kNjRwMDRqd3UxaHl1ZGh0NGI5dXJzMzZwZHB3cmZ3dWR6aiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3oriO0OEd9QIDdllqo/giphy.gif",
  "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWlmcDM1Mnhocm5tZGN5OTl0aWhhN21hMzdxZzdrdWs4Nmx4YWI1NSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/JIX9t2j0ZTN9S/giphy.gif",
];

const noTexts = [
  "Emin misin ;(",
  "Gerçekten mi?",
  "Bir daha düşünsen?",
  "Bence yanlışlıkla bastın...",
  "Kalbim mini mini kırıldı",
  "Son kararın mı?",
];

const finalMessage =
  "Şansa tanışmamıza rağmen, ihtimallere dayalı konuşmamıza rağmen, hayatıma ani bir adım atmana ve beni şaşırtmana rağmen hayatıma giren en güzel parçasın sevgilim. Umarım bütün doğum günlerini beraber kutlarız. Seni seviyorum🤍 -kerem ";

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2 + Math.random() * 2,
        size: 6 + Math.random() * 9,
        color: ["#ff4fa3", "#ff85c1", "#ffd1e8", "#ffffff", "#ff2f92"][
          Math.floor(Math.random() * 5)
        ],
      })),
    []
  );

  return (
    <div className="confetti-wrap">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="confetti"
          initial={{ y: -30, rotate: 0, opacity: 1 }}
          animate={{ y: "110vh", rotate: 500, opacity: 0 }}
          transition={{ duration: p.duration, delay: p.delay }}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.3,
            background: p.color,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState("question");
  const [noCount, setNoCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);

  const gif = cuteGifs[noCount % cuteGifs.length];
  const noText = noTexts[Math.min(noCount, noTexts.length - 1)];

  const dodgeNo = () => {
    setNoCount((n) => n + 1);
    setYesScale((s) => Math.min(s + 0.13, 1.8));
    setNoPos({
      x: Math.random() * 240 - 120,
      y: Math.random() * 150 - 75,
    });
  };

  return (
    <>
      <style>{`
        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
        }

        .page {
          width: 100vw;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(circle at 20% 20%, #ffd6ea, transparent 28%),
            radial-gradient(circle at 80% 80%, #e879f9, transparent 30%),
            linear-gradient(135deg, #ffd1e8, #f9a8d4, #ec4899);
          color: #74133f;
          position: relative;
        }

        .card {
          width: min(440px, 92vw);
          min-height: 560px;
          padding: 32px 26px;
          border-radius: 34px;
          background: rgba(255, 255, 255, 0.34);
          border: 1px solid rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(22px);
          box-shadow: 0 30px 80px rgba(190, 24, 93, 0.25);
          text-align: center;
        }

        .iconBox {
          width: 68px;
          height: 68px;
          margin: 0 auto 18px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 15px 35px rgba(190, 24, 93, 0.18);
        }

        h1 {
          font-size: 42px;
          line-height: 0.95;
          margin: 0;
          font-weight: 900;
          color: white;
        }

        h2 {
          font-size: 32px;
          margin: 0;
          font-weight: 900;
          color: white;
        }

        .sub {
          font-weight: 700;
          color: #9d2559;
          margin: 12px 0 20px;
        }

        .gif {
          width: 190px;
          height: 190px;
          object-fit: contain;
          background: rgba(255, 255, 255, 0.35);
          border-radius: 28px;
          padding: 12px;
          border: 1px solid rgba(255, 255, 255, 0.55);
          box-shadow: 0 18px 40px rgba(190, 24, 93, 0.15);
        }

        .noText {
          margin: 18px auto 0;
          padding: 11px 16px;
          border-radius: 18px;
          width: fit-content;
          background: rgba(255, 255, 255, 0.45);
          font-weight: 900;
          color: #9d174d;
        }

        .buttons {
          margin-top: 28px;
          min-height: 105px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          position: relative;
        }

        .btn {
          border: 1.5px solid rgba(255, 255, 255, 0.8);
          background: rgba(255, 255, 255, 0.28);
          color: #8a164f;
          padding: 13px 30px;
          border-radius: 999px;
          font-size: 16px;
          font-weight: 900;
          cursor: pointer;
          backdrop-filter: blur(14px);
          box-shadow: 0 12px 30px rgba(190, 24, 93, 0.16);
        }

        .yesBtn {
          color: white;
          background: linear-gradient(135deg, rgba(236,72,153,.85), rgba(244,63,94,.85));
        }

        .messageBtn {
          margin-top: 28px;
          color: white;
          background: linear-gradient(135deg, #d946ef, #ec4899, #f43f5e);
          padding: 15px 34px;
        }

        .messageBox {
          margin-top: 25px;
          padding: 20px;
          border-radius: 24px;
          background: rgba(255,255,255,0.42);
          border: 1px solid rgba(255,255,255,0.6);
          font-weight: 800;
          line-height: 1.5;
          color: #7f1d4f;
        }

        .confetti-wrap {
          position: fixed;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 100;
        }

        .confetti {
          position: absolute;
          top: 0;
          border-radius: 3px;
        }
      `}</style>

      <main className="page">
        <motion.div
          className="card"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {stage === "question" && (
              <motion.div
                key="question"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="iconBox"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Heart fill="#ec4899" color="#ec4899" size={35} />
                </motion.div>

                <h1>Beni seviyor musun?</h1>
                <p className="sub">Cevabını dikkatli seç, kalp hassas modda.</p>

                <motion.img
                  key={gif}
                  src={gif}
                  className="gif"
                  alt="sevimli gif"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif";
                  }}
                />

                {noCount > 0 && (
                  <motion.div
                    key={noText}
                    className="noText"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    {noText}
                  </motion.div>
                )}

                <div className="buttons">
                  <motion.button
                    className="btn yesBtn"
                    animate={{ scale: yesScale }}
                    whileHover={{ scale: yesScale + 0.08 }}
                    whileTap={{ scale: yesScale - 0.05 }}
                    onClick={() => setStage("message")}
                  >
                    Evet
                  </motion.button>

                  <motion.button
                    className="btn"
                    animate={{ x: noPos.x, y: noPos.y }}
                    transition={{ type: "spring", stiffness: 240, damping: 13 }}
                    onMouseEnter={dodgeNo}
                    onTouchStart={dodgeNo}
                    onClick={(e) => {
                      e.preventDefault();
                      dodgeNo();
                    }}
                  >
                    Hayır
                  </motion.button>
                </div>
              </motion.div>
            )}

            {stage === "message" && (
              <motion.div
                key="message"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="iconBox"
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Sparkles color="#ec4899" size={36} />
                </motion.div>

                <h2>İşte bunu duymak istiyordum🤍</h2>
                <p className="sub">Sana söylemek istediğim bir şey var spenyam</p>

                <motion.button
                  className="btn messageBtn"
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  onClick={() => setShowMessage(true)}
                >
                  Mesajımı Oku 🤍
                </motion.button>

                {showMessage && (
                  <>
                    <Confetti />
                    <motion.div
                      className="messageBox"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {finalMessage}
                    </motion.div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </>
  );
}