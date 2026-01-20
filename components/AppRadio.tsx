import { Alert, FlatList, Modal, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Text, Searchbar, MD3Theme, IconButton, Switch } from 'react-native-paper'
import { consultarEmisoras } from '../helpers/RadioApi'
import { Emisora, Emisoras } from '../model/Types'
import EmisoraCard from './EmisoraCard'
import Reproductor from './Reproductor'
import { SafeAreaView } from "react-native-safe-area-context"
import { temaClaro } from '../themes/TemaClaro'
import { temaOscuro } from '../themes/TemaOscuro'
import AsyncStorage from '@react-native-async-storage/async-storage'

type AppRadioProps = {
    tema: MD3Theme
    setTema: (tema: MD3Theme) => void
}

export default function AppRadio({ tema, setTema }: AppRadioProps) {
    const [búsqueda, setBúsqueda] = useState('')
    const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([])
    const [emisora, setEmisora] = useState<Emisora | undefined>(undefined)
    const [temaOscuroActivado, setTemaOscuroActivado] = useState(tema === temaOscuro)

    const accionConsultarEmisoras = async () => {
        try {
            const emisoras = await consultarEmisoras(búsqueda)
            setListaEmisoras(emisoras)
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'Error desconocido')
        }
    }

    const cambiarTema = async () => {
        if (temaOscuroActivado === true) {
            setTema(temaOscuro)
            await AsyncStorage.setItem('tema', 'oscuro')
        } else {
            setTema(temaClaro)
            await AsyncStorage.setItem('tema', 'claro')
        }
    }

    useEffect(() => {
        cambiarTema()
    }, [temaOscuroActivado])

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: tema.colors.background }}>
            <View className="flex-1 p-4 gap-4">
                <View className="items-center">
                    <Text variant="titleLarge">Radios del Mundo</Text>
                </View>
                <Searchbar
                    placeholder="Buscar emisoras..."
                    value={búsqueda}
                    onChangeText={setBúsqueda}
                    onSubmitEditing={accionConsultarEmisoras}
                    onIconPress={accionConsultarEmisoras}
                />
                <FlatList
                    data={listaEmisoras}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <EmisoraCard emisora={item} setEmisora={setEmisora} />
                    )}
                    contentContainerStyle={{ gap: 12 }}
                />
                <View className="flex-row justify-end items-center">
                    <IconButton
                        icon="weather-sunny"
                        size={20}
                        disabled={temaOscuroActivado === true}
                    />
                    <Switch
                        value={temaOscuroActivado}
                        onValueChange={setTemaOscuroActivado}
                    />
                    <IconButton
                        icon="weather-night"
                        size={20}
                        disabled={temaOscuroActivado === false}
                    />
                </View>
            </View>
            <Modal visible={emisora !== undefined} transparent animationType="slide">
                {emisora && <Reproductor emisora={emisora} setEmisora={setEmisora} />}
            </Modal>
        </SafeAreaView>
    )
}