export const palette = ['var(--yellow)', 'var(--pink)', 'var(--green)', 'var(--blue)', 'var(--orange)', 'var(--lilac)'];
export const colourFor = (i: number) => palette[i % palette.length];
export const fmt = (d: Date) => d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
