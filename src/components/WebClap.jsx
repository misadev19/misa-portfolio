import { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { doc, onSnapshot, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";
import { useLanguage } from "../context/useLanguage";
import { translations } from "../i18n";

const STORAGE_KEY = "misa-web-clapped";
const clapRef = doc(db, "stats", "webClap");

export default function WebClap() {
  const { language } = useLanguage();
  const t = translations[language];
  const [clapped, setClapped] = useState(
    () => localStorage.getItem(STORAGE_KEY) === "true",
  );
  const [count, setCount] = useState(null);
  const [clapping, setClapping] = useState(false);
  const [pending, setPending] = useState(false);

  // Fetch clap count from Firestore in real time
  useEffect(() => {
    const unsubscribe = onSnapshot(
      clapRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setCount(snapshot.data().count);
        }
      },
      (error) => {
        console.error("拍手回数の取得に失敗しました:", error);
      },
    );

    return () => unsubscribe();
  }, []);

  // Clap logic
  const handleClap = async () => {
    if (clapped || pending) return;

    setPending(true);

    try {
      await updateDoc(clapRef, {
        count: increment(1),
      });

      localStorage.setItem(STORAGE_KEY, "true");
      setClapped(true);

      setClapping(true);
      window.setTimeout(() => setClapping(false), 500);
    } catch (error) {
      console.error("拍手の送信に失敗しました:", error);
      alert("Failed to send your clap. Please try again later.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="web-clap">
      <button
        className={`web-clap-button ${
          clapped ? "clapped" : ""
        } ${clapping ? "clapping" : ""}`}
        onClick={handleClap}
        disabled={clapped || pending}
        aria-label="Send applause"
        aria-pressed={clapped}
      >
        <FiHeart size={17} />
        <span className="web-clap-text">
          <span className="clap-default">CLAP</span>
          <span className="clap-thanks">Thank you!</span>
        </span>
        {clapped && count !== null && (
          <span className="web-clap-count">{count}</span>
        )}
      </button>

      {clapped && (
        <p className="web-clap-label">
          {t.webClap.thankYou}
          <span>{t.webClap.message}</span>
        </p>
      )}
    </div>
  );
}
