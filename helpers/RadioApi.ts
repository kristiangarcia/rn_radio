import { Emisora, Emisoras } from '../model/Types';

const DEFAULT_ICON = 'https://via.placeholder.com/150?text=Sin+Imagen';

export async function consultarEmisoras(nombre: string): Promise<Emisoras> {
    const nombreCodificado = encodeURIComponent(nombre);
    const url = `http://162.55.180.156/json/stations/byname/${nombreCodificado}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'User-Agent': 'RadiosMundo/1.0'
        }
    });

    if (!response.ok) {
        throw new Error(`Error al consultar emisoras: ${response.status}`);
    }

    const datosAPI = await response.json();

    const emisoras: Emisoras = datosAPI.map((estacion: any): Emisora => {
        const tagsArray = estacion.tags ? estacion.tags.split(',').slice(0, 8) : [];
        const tagsString = tagsArray.join(',');

        return {
            id: estacion.stationuuid || '',
            nombre: estacion.name || '',
            icono: estacion.favicon || DEFAULT_ICON,
            tags: tagsString,
            pais: estacion.country || '',
            codigoPais: estacion.countrycode || '',
            idioma: estacion.language || '',
            url: estacion.url_resolved || estacion.url || ''
        };
    });

    return emisoras;
}
