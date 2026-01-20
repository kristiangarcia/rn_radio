import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import { temaClaro } from 'themes/TemaClaro'
import { temaOscuro } from 'themes/TemaOscuro'
import AppRadio from 'components/AppRadio'
import { PaperProvider, MD3Theme } from 'react-native-paper'
import AsyncStorage from '@react-native-async-storage/async-storage'

import './global.css'

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined)

  const cargarTemaInicial = async () => {
    const temaGuardado = await AsyncStorage.getItem('tema')
    if (temaGuardado === null) {
      setTema(temaClaro)
    } else if (temaGuardado === 'claro') {
      setTema(temaClaro)
    } else if (temaGuardado === 'oscuro') {
      setTema(temaOscuro)
    }
  }

  useEffect(() => {
    cargarTemaInicial()
  }, [])

  if (tema === undefined) {
    return <View />
  }

  return (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema} />
    </PaperProvider>
  )
}