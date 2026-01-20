import React, { useState, useRef, useEffect } from 'react'
import { View, Image, Pressable, Alert } from 'react-native'
import { IconButton, useTheme, Text } from 'react-native-paper'
import Slider from '@react-native-community/slider'
import { Audio } from 'expo-av'
import { Emisora } from '../model/Types'

type ReproductorProps = {
    emisora: Emisora
    setEmisora: (emisora: Emisora | undefined) => void
}

export default function Reproductor({ emisora, setEmisora }: ReproductorProps) {
    const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false)
    const [volumen, setVolumen] = useState(1)
    const radio = useRef<Audio.Sound>(new Audio.Sound())
    const theme = useTheme()

    const reproducir = async () => {
        try {
            await radio.current.loadAsync(
                { uri: emisora.url },
                { shouldPlay: true }
            )
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'Error al reproducir')
        }
    }

    const detenerReproduccion = async () => {
        await radio.current.unloadAsync()
    }

    useEffect(() => {
        const cambiarVolumen = async () => {
            await radio.current.setVolumeAsync(volumen)
        }
        cambiarVolumen()
    }, [volumen])

    const playPulsado = () => {
        if (reproduciendo === false) {
            setReproduciendo(true)
            reproducir()
        } else {
            setReproduciendo(false)
            detenerReproduccion()
        }
    }

    return (
        <View className="flex-1">
            <Pressable
                className="flex-1"
                style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
                onPress={() => {
                    detenerReproduccion()
                    setEmisora(undefined)
                }}
            />
            <View
                className="w-full absolute bottom-0 p-4 rounded-t-xl items-center"
                style={{ backgroundColor: theme.colors.elevation.level3 }}
            >
                <Image
                    source={{ uri: emisora.icono }}
                    className="w-full"
                    resizeMode="contain"
                    style={{ aspectRatio: 1 }}
                />
                <View className="items-center mt-2">
                    <Text variant="titleLarge">{emisora.nombre}</Text>
                </View>
                <View className="flex-row items-center gap-2 mt-2">
                    <Image
                        source={{ uri: `https://flagsapi.com/${emisora.codigoPais}/flat/32.png` }}
                        style={{ width: 32, height: 32 }}
                    />
                    <Text variant="bodyMedium">{emisora.pais}</Text>
                </View>
                <View className="items-center mt-4">
                    <IconButton
                        icon={reproduciendo === true ? 'pause-circle' : 'play-circle'}
                        iconColor={theme.colors.primary}
                        size={48}
                        onPress={playPulsado}
                        loading={reproduciendo === undefined}
                        disabled={reproduciendo === undefined}
                    />
                </View>
                <View className="flex-row items-center gap-2 w-full mt-4">
                    <IconButton
                        icon="volume-low"
                        size={22}
                        iconColor={theme.colors.onSurfaceVariant}
                    />
                    <View className="flex-1">
                        <Slider
                            minimumValue={0}
                            maximumValue={1}
                            step={0.01}
                            value={volumen}
                            onValueChange={setVolumen}
                        />
                    </View>
                    <IconButton
                        icon="volume-high"
                        size={22}
                        iconColor={theme.colors.onSurfaceVariant}
                    />
                </View>
            </View>
        </View>
    )
}
