
import { describe, it, expect, vi, afterEach } from 'vitest';

// Función para ejecutar el programa
async function ejecutarPrograma(edad) {
    vi.resetModules();

    vi.stubGlobal('prompt', vi.fn().mockReturnValue(String(edad)));

    const consoleMock = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errorMock = vi.spyOn(console, 'error').mockImplementation(() => {});

    await import('./tipoUsuario.js');

    return { consoleMock, errorMock };
}

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe('Ejercicio 1.1.a - Tipo de usuario', () => {

    it.each([0, 15, 17])('Con edad %i muestra Menor de edad', async (edad) => {
        const { consoleMock } = await ejecutarPrograma(edad);

        expect(consoleMock).toHaveBeenCalledWith('Menor de edad');
    });

    it.each([18, 40, 65])('Con edad %i muestra Trabajando o estudiando', async (edad) => {
        const { consoleMock } = await ejecutarPrograma(edad);

        expect(consoleMock).toHaveBeenCalledWith('Trabajando o estudiando');
    });

    it.each([66, 80, 120])('Con edad %i muestra Jubilado', async (edad) => {
        const { consoleMock } = await ejecutarPrograma(edad);

        expect(consoleMock).toHaveBeenCalledWith('Jubilado');
    });

    it('Comprueba el error de edad negativa', async () => {
        const { errorMock } = await ejecutarPrograma(-5);

        expect(errorMock).toHaveBeenCalledWith('La edad debe ser positiva');
    });

    it('Comprueba el error de edad con decimales', async () => {
        const { errorMock } = await ejecutarPrograma(20.5);

        expect(errorMock).toHaveBeenCalledWith('Introduce la edad sin decimales');
    });

    it('Comprueba el error cuando no es un número', async () => {
        const { errorMock } = await ejecutarPrograma('hola');

        expect(errorMock).toHaveBeenCalledWith('La edad introducida no es un número');
    });

});
