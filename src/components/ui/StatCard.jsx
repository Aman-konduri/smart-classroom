import { motion, useReducedMotion } from "framer-motion";
export default function StatCard({
  icon: Icon,
  title,
  value,
  unit,
  children,
  extra,
  index = 0,
  tone = "cyan",
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      className="glass stat"
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.28 }}
    >
      <h3>
        <Icon className={tone} />
        {title}
      </h3>
      <div className="row gap-2">
        <div className="number">
          <motion.span
            key={value}
            initial={reduced ? false : { opacity: 0.65 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.32 }}
          >
            {value}
          </motion.span>
          <small>{unit}</small>
        </div>
        {extra}
      </div>
      {children && <div className="stat-caption">{children}</div>}
    </motion.article>
  );
}
