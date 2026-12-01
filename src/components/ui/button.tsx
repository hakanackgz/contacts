import React from 'react'
import { SafeAreaView, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { RouteType } from '../routes/RouteType'

type Props = RouteType<'Button'>

const Button: React.FC<Props> = ({title,style}) => {
    return (
        <TouchableOpacity style={style}>
            <Text style={{ fontSize: 18,fontWeight:"500" }}>{title}</Text>
        </TouchableOpacity>
    )
}

export default Button
