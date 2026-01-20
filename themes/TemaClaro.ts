import { MD3LightTheme } from "react-native-paper"

export const temaClaro = {
    ...MD3LightTheme,
    roundness: 12, // redondeo de las esquinas
    colors: {
        ...MD3LightTheme.colors,
        background: "#f6f7fb", // fondo del contenedor principal de la app (aplicarlo manualmente)
        secondaryContainer: '#e8ecff', // color para el fondo de los chips
        onSecondaryContainer: '#2c2f6c', // color del texto de los chips
        onSurface: '#1f1f28', // texto del título principal, título y subtítulo de los Card.Title
        onSurfaceVariant: '#6b6f8a', // texto para el texto escrito en el Searchbar
        elevation: { // colores para superficies elevadas. Hay que proporcionarlos todos
            level0: 'transparent',
            level1: '#FFFFFF', // fondo de las cards
            level2: '#f9faff',
            level3: '#eef1ff', // fondo del Searchbar
            level4: '#e6e9f5',
            level5: '#dee2f0',
        }
    },
}