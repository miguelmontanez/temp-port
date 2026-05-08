import styles from "./style.module.scss";
import { useInView, motion } from "framer-motion";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { slideUp, opacity } from "./animation";
import Rounded from "../../common/RoundedButton/RoundedButton";

export default function Description() {
  const phrase =
    "Senior E-commerce Developer with 7+ years building high-performing online stores. I specialize in Shopify, WooCommerce, and custom solutions that drive real revenue growth. My results-driven approach combines technical excellence with deep business acumen, delivering scalable, conversion-focused experiences tailored to your goals.";
  const description = useRef(null);
  const isInView = useInView(description);
  const router = useRouter();

  const handleNavigate = () => {
    router.push("/about");
  };

  return (
    <div ref={description} className={styles.description}>
      <div className={styles.body}>
        <p>
          {phrase.split(" ").map((word, index) => {
            return (
              <span key={index} className={styles.mask}>
                <motion.span
                  variants={slideUp}
                  custom={index}
                  animate={isInView ? "open" : "closed"}
                  key={index}
                >
                  {word}
                </motion.span>
              </span>
            );
          })}
        </p>
        <motion.p variants={opacity} animate={isInView ? "open" : "closed"}>
          From e-commerce platforms to custom builds, I deliver solutions that don't just look great but drive measurable results. My expertise spans store optimization, conversion rate improvement, payment integration, and performance enhancement. Every project is built with clean code, attention to detail, and a focus on exceeding expectations and delivering real value to your business.
        </motion.p>
        {/* <div data-scroll data-scroll-speed={0.1}>
          <Rounded className={styles.button} onClick={handleNavigate}>
            <p>Explore my work</p>
          </Rounded>
        </div> */}
      </div>
    </div>
  );
}
