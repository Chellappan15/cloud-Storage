import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Pressable } from "react-native";
import MaterialIcons from '@react-native-vector-icons/material-icons';

type Props = {
    fileId: number;
    onDelete: (id: number) => void;
    onGiveAccess?: (id: number) => void;
};

const FileMenu = ({ fileId, onDelete, onGiveAccess }: Props) => {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <View onTouchCancel={() => {
            setShowMenu(false);
        }}>
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShowMenu((prev) => !prev)}
                style={styles.fileMenuButton}
            >
                <MaterialIcons name="more-vert" size={18} color="#FFF" />
            </TouchableOpacity>

            {showMenu && (
                <View style={styles.menu}>
                    <TouchableOpacity
                        style={styles.menuItem}
                        onPress={() => {
                            setShowMenu(false);
                            onDelete(fileId);
                        }}
                    >
                        <MaterialIcons
                            name="delete-outline"
                            size={20}
                            color="#E53935"
                        />
                        <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.menuItem}
                        onPress={() => {
                            setShowMenu(false);
                            onGiveAccess?.(fileId);
                        }}
                    >
                        <MaterialIcons
                            name="person-add-alt-1"
                            size={20}
                            color="#4F46E5"
                        />
                        <Text style={styles.menuText}>Give access</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    fileMenuButton: {
        width: 34,
        height: 34,
        borderRadius: 12,
        backgroundColor: '#1A1B2F',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#31345E',
    },
    menu: {
        position: "absolute",
        // top: ,
        right: 40,
        width: 140,
        backgroundColor: "#fff",
        borderRadius: 10,
        overflow: "hidden",

        // Android
        elevation: 6,

        // iOS
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 8,
        paddingHorizontal: 8,
    },
    menuText: {
        fontSize: 15,
        color: "#333",
        fontWeight: "500",
    },
    deleteText: {
        fontSize: 15,
        color: "#E53935",
        fontWeight: "600",
    },
    divider: {
        height: 1,
        backgroundColor: "#E5E5E5",
        marginHorizontal: 8,
    },
})

export default FileMenu;