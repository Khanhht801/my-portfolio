// Reusable keyframe presets. `direction` is -1 or 1 (alternate by index).
const ease = 'cubic-bezier(.2,.8,.25,1)';

export const card3D = (direction, mobile = false) => ({
  frames: [
    { opacity: 0, transform: `translate3d(${direction * (mobile ? 18 : 65)}px,45px,-65px) rotateX(8deg) rotateY(${direction * 7}deg) rotateZ(${direction * 2}deg) scale(.94)`, filter: 'blur(5px)' },
    { opacity: 1, transform: 'translate3d(0,-4px,0) rotateX(-1deg) rotateY(0deg) rotateZ(0deg) scale(1.007)', filter: 'blur(0px)', offset: .8 },
    { opacity: 1, transform: 'none', filter: 'blur(0px)' },
  ],
  options: { duration: 1050, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' },
});

export const fadeUp = (order = 0) => ({
  frames: [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }],
  options: { duration: 620, delay: 100 + order * 90, easing: ease, fill: 'backwards' },
});

export const popIn = (direction, order = 0) => ({
  frames: [
    { opacity: 0, transform: `translate3d(${direction * -20}px,25px,-30px) rotate(-9deg) scale(.8)` },
    { opacity: 1, transform: 'translate3d(0,-8px,20px) rotate(3deg) scale(1.06)', offset: .7 },
    { opacity: 1, transform: 'none' },
  ],
  options: { duration: 1100, delay: 100 + order * 90, easing: ease, fill: 'backwards' },
});

export const sweep = () => ({
  frames: [{ transform: 'translateX(-160%) skewX(-24deg)', opacity: 0 }, { opacity: .65, offset: .35 }, { transform: 'translateX(220%) skewX(-24deg)', opacity: 0 }],
  options: { duration: 1150, delay: 200, easing: 'ease-in-out' },
});

// Light horizontal slide for labels and rows. Compositor-only (opacity/transform).
export const slideIn = (direction = -1, order = 0) => ({
  frames: [{ opacity: 0, transform: `translate3d(${direction * 28}px,0,0)` }, { opacity: 1, transform: 'none' }],
  options: { duration: 700, delay: order * 80, easing: ease, fill: 'backwards' },
});

// Small pop for chips, badges and list items.
export const scaleIn = (order = 0) => ({
  frames: [{ opacity: 0, transform: 'translateY(10px) scale(.92)' }, { opacity: 1, transform: 'none' }],
  options: { duration: 600, delay: order * 70, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'backwards' },
});
