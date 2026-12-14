import { FIGURES_ALLIES } from './figures-allies';
import { FIGURES_AXIS } from './figures-axis';
import { FIGURE_NAME_BY_ID } from './figure-names';

export const FIGURES = [...FIGURES_AXIS, ...FIGURES_ALLIES].sort((a, b) =>
  a.name.localeCompare(b.name)
);

export const FIGURE_BY_ID: Record<string, (typeof FIGURES)[number]> = Object.fromEntries(
  FIGURES.map((figure) => [figure.id, figure])
);

for (const figure of FIGURES) {
  if (FIGURE_NAME_BY_ID[figure.id] !== figure.name) {
    throw new Error(`Figure name index is missing ${figure.id}`);
  }
}

for (const id of Object.keys(FIGURE_NAME_BY_ID)) {
  if (!FIGURE_BY_ID[id]) {
    throw new Error(`Figure name index has an unknown id ${id}`);
  }
}
