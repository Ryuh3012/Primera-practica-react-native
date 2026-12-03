import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

interface Props {

    label: string,
    onPress?: () => void
    onLongPress?: () => void
    position: 'right'

}

const Fab = ({ label, onLongPress, onPress, position }: Props) => {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.FloatingButton,
            pressed ? { opacity: 0.7 } : { opacity: 1 },
            position === 'right' ? styles.positionRight : styles.positionLeft
            ]}
            onLongPress={onLongPress}

        >
            <Text style={{ color: "#ffff", fontSize: 20 }}>{label}</Text>
        </Pressable>
    )
}

export default Fab

const styles = StyleSheet.create({
    FloatingButton: {
        position: "absolute",
        bottom: 20,
        backgroundColor: '#65558F',
        padding: 20,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        elevation: 3,
        shadowRadius: 4
    },
    positionRight: {
        right: 20,
    },
    positionLeft: {
        left: 20
    }

})