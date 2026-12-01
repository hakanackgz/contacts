import React from 'react'
import { Text, StyleSheet, View } from 'react-native'
import { AvatarProps } from '../../models/ui/avatarProps'
import { getInitials } from '../../utils/fuctions'
import { AppColors } from '../../theme/colors'

const Avatar: React.FC<AvatarProps> = ({ firstName,lastName }) => {
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 18 ,color:AppColors.WHITE,fontWeight:"800"}}>{getInitials(firstName,lastName)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:AppColors.PROFILE,
        width:45,
        height:45,
        borderRadius:100
    },
})

export default Avatar
