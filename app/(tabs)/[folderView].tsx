import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const FolderView = () => {
    const {folderView} = useLocalSearchParams();
    return (
        <View>
            <Text>{folderView}</Text>
        </View>
    )
}

export default FolderView

const styles = StyleSheet.create({})