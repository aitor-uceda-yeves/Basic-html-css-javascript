import { describe, it, expect, vi } from 'vitest';

// Importamos el código del ejercicio
import './tipoUsuario.js';

describe('Ejercicio 1.1.a - Tipo de usuario', () => {

    it.each([0, 15, 17])('Con edad %i muestra Menor de edad', (edad) => {
        vi.spyOn(window, 'prompt').mockReturnValue(String(edad));
        const consoleMock = vi.spyOn(console, 'log').mockImplementation(() => {});

        // Aquí se ejecutaría el programa
        // Comprobamos el mensaje esperado
        expect(consoleMock).toHaveBeenCalledWith('Menor de edad');

        vi.restoreAllMocks();
    });

    it.each([18, 40, 65])('Con edad %i muestra Trabajando o estudiando', (edad) => {
        vi.spyOn(window, 'prompt').mockReturnValue(String(edad));
        const consoleMock = vi.spyOn(console, 'log').mockImplementation(() => {});

        expect(consoleMock).toHaveBeenCalledWith('Trabajando o estudiando');

        vi.restoreAllMocks();
    });

    it.each([66, 80, 120])('Con edad %i muestra Jubilado', (edad) => {
        vi.spyOn(window, 'prompt').mockReturnValue(String(edad));
        const consoleMock = vi.spyOn(console, 'log').mockImplementation(() => {});

        expect(consoleMock).toHaveBeenCalledWith('Jubilado');

        vi.restoreAllMocks();
    });

    it('Comprueba el error de edad negativa', () => {
        vi.spyOn(window, 'prompt').mockReturnValue('-5');
        const consoleMock = vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(consoleMock).toHaveBeenCalledWith('La edad debe ser positiva');

        vi.restoreAllMocks();
    });

    it('Comprueba el error de edad con decimales', () => {
        vi.spyOn(window, 'prompt').mockReturnValue('20.5');
        const consoleMock = vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(consoleMock).toHaveBeenCalledWith('Introduce la edad sin decimales');

        vi.restoreAllMocks();
    });

    it('Comprueba el error cuando no es un número', () => {
        vi.spyOn(window, 'prompt').mockReturnValue('hola');
        const consoleMock = vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(consoleMock).toHaveBeenCalledWith('La edad introducida no es un número');

        vi.restoreAllMocks();
    });

});
