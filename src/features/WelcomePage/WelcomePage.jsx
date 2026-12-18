"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

const features = [
  { number: "01", title: "Projects" },
  { number: "02", title: "Tasks" },
  { number: "03", title: "Collaboration" },
  { number: "04", title: "Productivity" },
];

const roles = {
  admin: {
    number: "01",
    label: "ADMIN",
    text: "Full control. Complete visibility.",
    cta: "ENTER AS ADMIN",
    accent: "bg-[#A78BFA]",
    fill: "bg-[#8B5CF6]",
    numberHover:
      "group-hover:text-[#F8F5FC] group-focus-visible:text-[#F8F5FC]",
    textHover:
      "group-hover:text-[#F8F5FC] group-focus-visible:text-[#F8F5FC]",
    mutedHover:
      "group-hover:text-[#F8F5FC]/80 group-focus-visible:text-[#F8F5FC]/80",
  },
  member: {
    number: "02",
    label: "MEMBER",
    text: "Your tasks. Your projects. Your workspace.",
    cta: "ENTER AS MEMBER",
    accent: "bg-[#EC4899]",
    fill: "bg-[#EC4899]",
    numberHover:
      "group-hover:text-[#171321] group-hover:[-webkit-text-stroke-color:#171321] group-focus-visible:text-[#171321] group-focus-visible:[-webkit-text-stroke-color:#171321]",
    textHover: "group-hover:text-[#171321] group-focus-visible:text-[#171321]",
    mutedHover:
      "group-hover:text-[#171321]/80 group-focus-visible:text-[#171321]/80",
  },
};

const circleVariants = {
  idle: { x: 0, scale: 1 },
  admin: { x: 14, scale: 1.1 },
  member: { x: -10, scale: 0.94 },
};

const squareVariants = {
  idle: { rotate: 0, scale: 1 },
  admin: { rotate: -4, scale: 0.94 },
  member: { rotate: 10, scale: 1.12 },
};

const barVariants = {
  idle: { x: 0 },
  admin: { x: -16 },
  member: { x: 16 },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] },
  },
};

function RevealLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden py-[0.04em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          delay: delay,
          ease: [0.2, 0.7, 0.2, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FeatureItem({ feature }) {
  return (
    <li className="group flex cursor-default items-baseline gap-4 border-t-2 border-[#171321] py-2.5 text-sm uppercase tracking-wide">
      <span className="w-8 bg-transparent px-1 font-mono text-xs text-[#8B5CF6] transition-colors duration-300 group-hover:bg-[#F9A8D4] group-hover:text-[#171321]">
        {feature.number}
      </span>
      <span className="font-semibold transition-transform duration-300 group-hover:translate-x-2">
        {feature.title}
      </span>
      <ArrowRight className="ml-auto size-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </li>
  );
}

function GeometricArt({ active }) {
  return (
    <motion.div
      animate={active === null ? "idle" : active}
      className="relative size-full overflow-hidden border-2 border-[#171321] bg-[#F8F5FC] shadow-[8px_8px_0_#171321] [background-image:linear-gradient(rgba(23,19,33,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(23,19,33,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
    >
      <motion.div
        variants={circleVariants}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="absolute top-[10%] left-[8%] size-[58%] rounded-full bg-[#8B5CF6]"
      />
      <motion.div
        variants={squareVariants}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="absolute right-[8%] bottom-[10%] size-[46%] border-2 border-[#171321] bg-[#EC4899]"
      />
      <motion.div
        variants={barVariants}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="absolute top-[52%] left-[-10%] h-[7%] w-[80%] bg-[#171321]"
      />
      <div className="absolute top-[12%] right-[12%] size-[20%] rounded-full border-2 border-[#171321]" />

      <span className="absolute bottom-[3%] left-[3%] text-6xl leading-none font-black tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_#171321]">
        FLOW
      </span>
      <span className="absolute top-2 left-3 font-mono text-[10px] font-bold tracking-widest">
        N°01
      </span>
    </motion.div>
  );
}

function RoleBlock({ role, onSelect, onActive }) {
  return (
    <motion.div variants={fadeUp} className="flex flex-1">
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={function () {
          onActive(true);
        }}
        onMouseLeave={function () {
          onActive(false);
        }}
        onFocus={function () {
          onActive(true);
        }}
        onBlur={function () {
          onActive(false);
        }}
        className="group relative flex min-h-[150px] w-full flex-1 overflow-hidden border-t-2 border-[#F8F5FC]/25 text-left text-[#F8F5FC] outline-none"
      >
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 h-full w-1.5 ${role.accent}`}
        />

        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 ${role.fill}`}
        />

        <span className="relative grid w-full grid-cols-[auto_1fr] items-center gap-5 px-6 py-5 sm:px-8">
          <span
            className={`text-[length:20vw] leading-none font-black tracking-[-0.06em] text-transparent transition-colors duration-300 [-webkit-text-stroke:2px_#F8F5FC] sm:text-[length:12vw] lg:text-[length:min(7.5vw,15dvh)] ${role.numberHover}`}
          >
            {role.number}
          </span>

          <span className="block">
            <span
              className={`block text-[length:8vw] leading-none font-black tracking-tight transition-all duration-300 group-hover:translate-x-2 sm:text-[length:5vw] lg:text-[length:min(2.6vw,5.2dvh)] ${role.textHover}`}
            >
              {role.label}
            </span>

            <span
              className={`mt-2 block max-w-xs text-sm text-[#C4B5FD] transition-all duration-300 group-hover:translate-x-2 ${role.mutedHover}`}
            >
              {role.text}
            </span>

            <span
              className={`mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] ${role.textHover}`}
            >
              <span className="relative">
                {role.cta}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-[0.25] bg-current transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </span>
        </span>
      </button>
    </motion.div>
  );
}

export default function WelcomePage({ onAdminSelect, onMemberSelect }) {
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(null);

  const [selected, setSelected] = useState(null);

  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") {
      setSelected(null);
      setActive(null);
    }
  }, [pathname]);

  function handleSelect(role) {
    if (selected !== null) {
      return;
    }

    setSelected(role);

    let callback = onMemberSelect;

    if (role === "admin") {
      callback = onAdminSelect;
    }

    window.setTimeout(
      function () {
        if (callback) {
          callback();
        }
      },
      reduceMotion ? 700 : 450
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="grid min-h-dvh bg-[#F8F5FC] text-[#171321] lg:h-dvh lg:grid-cols-[1fr_1fr] lg:overflow-hidden">
        <section className="relative flex flex-col justify-between gap-6 overflow-hidden px-5 py-5 sm:px-8 lg:px-10 lg:py-7">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase"
            >
              <span>TaskFlow ®</span>
              <span className="hidden sm:block">
                Project management — 2026
              </span>
            </motion.div>

            <h1 className="mt-4 text-[17vw] leading-[0.85] font-black tracking-[-0.07em] sm:text-[length:13vw] lg:mt-6 lg:text-[length:min(10vw,16dvh)]">
              <RevealLine>TASKFLOW</RevealLine>
            </h1>

            <h2 className="mt-4 text-[9vw] leading-[0.95] font-bold tracking-tight uppercase sm:text-[length:6vw] lg:mt-6 lg:text-[length:min(4.2vw,7dvh)]">
              <RevealLine delay={0.1}>Make work</RevealLine>
              <RevealLine delay={0.2}>
                Move{" "}
                <span className="bg-[#F9A8D4] px-[0.12em]">
                  forward.
                </span>
              </RevealLine>
            </h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-4 hidden max-w-sm text-base text-[#171321]/75 sm:block [@media(max-height:640px)]:hidden"
            >
              A smarter space to organize projects, collaborate, and get things done.
            </motion.p>
          </div>

          <motion.ul
            variants={container}
            initial="hidden"
            animate="show"
            className="hidden max-w-[16rem] sm:block lg:max-w-[45%] [@media(max-height:600px)]:hidden"
          >
            {features.map((feature) => {
              return (
                <motion.div key={feature.number} variants={fadeUp}>
                  <FeatureItem feature={feature} />
                </motion.div>
              );
            })}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.2, 0.7, 0.2, 1],
            }}
            className="relative mb-2 hidden aspect-[4/3] w-full max-w-sm sm:block lg:absolute lg:right-8 lg:bottom-8 lg:mb-0 lg:aspect-square lg:w-[min(30vw,36dvh)] lg:max-w-none"
          >
            <GeometricArt active={active} />
          </motion.div>
        </section>

        <section className="flex flex-col bg-[#171321] text-[#F8F5FC] lg:border-l-2 lg:border-[#30263F]">
          <div className="px-6 pt-6 pb-5 sm:px-8 lg:pt-7">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#C4B5FD] uppercase">
              Demo access · No registration required
            </p>

            <h2 className="mt-3 text-[8vw] leading-[0.95] font-black tracking-tight uppercase sm:text-[5vw] lg:text-[min(3.2vw,6dvh)]">
              <RevealLine delay={0.2}>How do you</RevealLine>
              <RevealLine delay={0.3}>want to enter?</RevealLine>
            </h2>

            <p className="mt-3 text-sm text-[#C4B5FD]">
              Choose your workspace experience.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-1 flex-col"
          >
            <RoleBlock
              role={roles.admin}
              onSelect={function () {
                handleSelect("admin");
              }}
              onActive={function (isOn) {
                setActive(isOn ? "admin" : null);
              }}
            />
            <RoleBlock
              role={roles.member}
              onSelect={function () {
                handleSelect("member");
              }}
              onActive={function (isOn) {
                setActive(isOn ? "member" : null);
              }}
            />
          </motion.div>
        </section>

        {selected !== null && (
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{
              duration: 0.45,
              ease: [0.2, 0.7, 0.2, 1],
            }}
            className={`fixed inset-0 z-50 grid place-items-center text-[#171321] ${
              selected === "admin"
                ? "bg-[#8B5CF6] text-[#F8F5FC]"
                : "bg-[#EC4899]"
            }`}
          >
            <span className="text-[min(16vw,24dvh)] leading-none font-black tracking-[-0.06em]">
              {roles[selected].label}
            </span>
          </motion.div>
        )}
      </main>
    </MotionConfig>
  );
}

