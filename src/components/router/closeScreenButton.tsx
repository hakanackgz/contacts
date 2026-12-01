import React from 'react'
import { SafeAreaView, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { CloseCircle } from 'iconsax-react-nativejs'

type Props = RouteType<'closeScreenButton'>

const CloseScreenButton: React.FC<Props> = ({ navigation, route }) => {
    return (
        <TouchableOpacity style={styles.container}>
        <CloseCircle/>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
})

export default CloseScreenButton
