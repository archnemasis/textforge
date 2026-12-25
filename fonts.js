// TextForge font list.
// To add a font: drop the .ttf/.otf into the fonts/ folder and add an entry below.
// "preset" is the starting style applied when the font is picked (all fields optional).
window.TF_FONTS = [
  {
    name: 'Super Mario 256',
    file: 'fonts/SuperMario256.ttf',
    sample: 'SUPER\nMARCO',
    preset: {
      pal: ['#009cda','#fcd000','#e71e07','#42b132','#fcd000','#e71e07','#42b132','#fcd000','#009cda','#42b132'],
      out: 30, outc: '#000000',
      dep: 15, dang: 90, depc: '#000000',
      lh: 83, sp: 0
    }
  },
  {
    name: 'Roblox 2015',
    file: 'fonts/BobloxClassic.ttf',
    sample: 'RōBLOX',
    preset: {
      pal: ['#ffffff'],
      out: 24, outc: '#e2231a',
      dep: 0, dang: 90, depc: '#000000',
      lh: 95, sp: -4
    }
  },
  {
    // Blorx Fill has no lowercase for these letters, so "swap" draws its capitals instead.
    // Lowercase o is the letter with the bar on top.
    name: 'Roblox 2006',
    file: 'fonts/BlorxFill.ttf',
    sample: 'RoBLOX',
    swap: { from: 'cdfghjkmnpqstvwyzōŌ', to: 'CDFGHJKMNPQSTVWYZoo' },
    preset: {
      pal: ['#ffffff'],
      out: 17, outc: '#ff0000',
      dep: 0, dang: 90, depc: '#000000',
      lh: 90, sp: 1
    }
  }
];
