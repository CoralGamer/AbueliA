import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { AGE_CATALOG } from '../data/ageCatalog';
import { MULTIVERSE_CATALOG } from '../data/multiverseCatalog';

describe('AbueliA — Catálogo de edades y simuladores interactivos', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('incluye los 5 perfiles de edad y variantes completas en todos los universos', () => {
    expect(AGE_CATALOG).toHaveLength(5);
    for (const universe of MULTIVERSE_CATALOG) {
      for (const step of universe.steps) {
        for (const profile of AGE_CATALOG) {
          const variant = step.variantsByAge[profile.id];
          expect(variant.headline.length).toBeGreaterThan(5);
          expect(variant.explanation.length).toBeGreaterThan(10);
          expect(variant.audioScript.length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('adapta la interfaz al cambiar al perfil Mayor Asistido (80+)', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Cambiar edad/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Mayor Asistido/i }));
    fireEvent.click(screen.getByRole('button', { name: /Entrar a los Universos/i }));

    expect(screen.getByText(/Perfil: Mayor Asistido \(80\+ años\)/i)).toBeInTheDocument();
    expect(document.documentElement.getAttribute('data-contrast')).toBe('high');
  });

  it('permite resolver el simulador anti-estafas de forma segura', () => {
    render(<App />);
    const exploreButtons = screen.getAllByRole('button', { name: /Explorar/i });
    fireEvent.click(exploreButtons[0]);

    fireEvent.click(screen.getByRole('button', { name: /Siguiente paso/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /llamar al número de siempre de mi familiar/i })
    );

    expect(screen.getByText(/¡Bien pensado!/i)).toBeInTheDocument();
  });
});
