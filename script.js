import gsap from 'https://cdn.skypack.dev/gsap@3.13.0';
import Draggable from 'https://cdn.skypack.dev/gsap@3.13.0/Draggable';
import { Pane } from 'https://cdn.skypack.dev/tweakpane@4.0.4';
gsap.registerPlugin(Draggable);

const config = {
  theme: 'dark',
  baseFrequency: 0.03,
  numOctaves: 5,
  type: 'turbulence',
  scale: 20,
  radius: 150,
  width: 2,
  timeScale: 0.2
};

const ctrl = new Pane({
  title: 'config'
});
let tl;
const update = () => {
  document.documentElement.dataset.theme = config.theme;
  document.documentElement.style.setProperty('--radius', config.radius);
  document.documentElement.style.setProperty('--width', config.width);
  gsap.set('feTurbulence', {
    attr: {
      type: config.type,
      baseFrequency: config.baseFrequency,
      numOctaves: config.numOctaves
    }
  });
  gsap.set('feDisplacementMap', {
    attr: {
      scale: config.scale
    }
  });
  if (tl) tl.timeScale(config.timeScale);
};

const sync = event => {
  if (
    !document.startViewTransition ||
    event.target.controller.view.labelElement.innerText !== 'theme'
  )
    return update();
  document.startViewTransition(() => update());
};

ctrl.addBinding(config, 'type', {
  options: {
    turbulence: 'turbulence',
    noise: 'noise'
  }
});

ctrl.addBinding(config, 'baseFrequency', {
  min: 0,
  max: 1,
  step: 0.01
});
ctrl.addBinding(config, 'numOctaves', {
  min: 0,
  max: 10,
  step: 1
});
ctrl.addBinding(config, 'scale', {
  min: 0,
  max: 100,
  step: 1
});
ctrl.addBinding(config, 'radius', {
  min: 0,
  max: 150,
  step: 1
});
ctrl.addBinding(config, 'width', {
  min: 1,
  max: 10,
  step: 1
});
ctrl.addBinding(config, 'timeScale', {
  min: 0.1,
  max: 10,
  step: 0.1
});
ctrl.addBinding(config, 'theme', {
  label: 'theme',
  options: {
    system: 'system',
    light: 'light',
    dark: 'dark'
  }
});

ctrl.on('change', sync);
update();

// make tweakpane panel draggable
const tweakClass = 'div.tp-dfwv';
const d = Draggable.create(tweakClass, {
  type: 'x,y',
  allowEventDefault: true,
  trigger: tweakClass + ' button.tp-rotv_b'
});
document.querySelector(tweakClass).addEventListener('dblclick', () => {
  gsap.to(tweakClass, {
    x: `+=${d[0].x * -1}`,
    y: `+=${d[0].y * -1}`,
    onComplete: () => {
      gsap.set(tweakClass, { clearProps: 'all' });
    }
  });
});

tl = gsap
  .timeline()
  .fromTo(
    'feOffset',
    {
      attr: {
        dx: 150
      }
    },
    {
      attr: {
        dx: -150
      },
      duration: 2,
      repeat: -1,
      ease: 'none'
    }
  )
  .fromTo(
    'feOffset:last-of-type',
    {
      attr: {
        dx: -150
      }
    },
    {
      attr: {
        dx: 150
      },
      duration: 4,
      repeat: -1,
      ease: 'none'
    },
    0
  )
  .timeScale(config.timeScale);
