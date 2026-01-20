import React from 'react'
import { Card, Chip } from 'react-native-paper'
import { Emisora } from '../model/Types'
import { View } from 'react-native'

type EmisoraCardProps = {
    emisora: Emisora
    setEmisora: (emisora: Emisora) => void
}

export default function EmisoraCard({ emisora, setEmisora }: EmisoraCardProps) {
    const tags = emisora.tags ? emisora.tags.split(',') : []

    return (
        <Card onPress={() => setEmisora(emisora)}>
            <Card.Title
                title={emisora.nombre}
                subtitle={`${emisora.pais} (${emisora.idioma})`}
                left={() => <Card.Cover source={{ uri: emisora.icono }} style={{ width: 50, height: 50 }} />}
            />
            <Card.Content>
                <View className="flex-row flex-wrap gap-2">
                    {tags.map((tag, index) => (
                        <View key={index} className="mb-1">
                            <Chip>{tag}</Chip>
                        </View>
                    ))}
                </View>
            </Card.Content>
        </Card>
    )
}