import React from 'react'
import { SafeAreaView, Text, StyleSheet, TextInput } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { AppColors } from '../../theme/colors'

type Props = RouteType<'input'>

const Input: React.FC<Props> = (props) => {
    return (
        <TextInput {...props} style={styles.input}/>
    )
}

const styles = StyleSheet.create({
    input: {
        marginVertical:3,
        fontSize:18,
        paddingVertical:10,
        borderBottomWidth:1,
        borderColor:AppColors.GRAY,
    },
})

export default Input
