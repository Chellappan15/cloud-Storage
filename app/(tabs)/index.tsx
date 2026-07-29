import React from 'react';
import {
    ActivityIndicator,
    View,
    StyleSheet,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

type FileItem = {
    id: string;
    name: string;
    path: string;
    size?: string;
    icon: string;
    accent: string;
};

type FolderItem = {
    id: string;
    name: string;
    path: string;
    accent: string;
};

const UploadedFilesAndFolders = () => {
    const folders: FolderItem[] = [
        { id: 'f1', name: 'Projects', path: '/Projects', accent: '#6C63FF' },
        { id: 'f2', name: 'Images', path: '/Images', accent: '#FF007F' },
        { id: 'f3', name: 'Invoices', path: '/Invoices', accent: '#8B5CF6' },
    ];

    const files: FileItem[] = [
        { id: 'file1', name: 'report.pdf', path: '/Projects/report.pdf', size: '1.2 MB', icon: 'picture-as-pdf', accent: '#FF007F' },
        { id: 'file2', name: 'photo.jpg', path: '/Images/photo.jpg', size: '350 KB', icon: 'image', accent: '#6C63FF' },
        { id: 'file3', name: 'notes.txt', path: '/Projects/notes.txt', size: '18 KB', icon: 'description', accent: '#22C55E' },
    ];

    const loading = false;
    const totalFiles = files.length;
    const totalFolders = folders.length;

    return (
        <View style={styles.screen}>
            {loading ? (
                <View style={styles.centerContent}>
                    <View style={styles.loadingRing}>
                        <ActivityIndicator size="large" color="#6C63FF" />
                    </View>
                    <Text style={styles.loadingTitle}>Syncing your cloud</Text>
                    <Text style={styles.loadingText}>Preparing folders and recent uploads.</Text>
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <View style={styles.heroCard}>
                        <View style={styles.heroTopRow}>
                            <View style={styles.heroBadge}>
                                <MaterialIcons name="cloud" size={18} color="#FFF" />
                                <Text style={styles.heroBadgeText}>Cloud Hub</Text>
                            </View>
                            <View style={styles.heroPill}>
                                <Text style={styles.heroPillText}>Live</Text>
                            </View>
                        </View>

                        <Text style={styles.heroTitle}>Your storage, styled.</Text>
                        <Text style={styles.heroSubtitle}>
                            A sharper view of your folders, uploads, and recent files in one place.
                        </Text>

                        <View style={styles.heroActions}>
                            <TouchableOpacity style={styles.primaryAction} activeOpacity={0.85}>
                                <MaterialIcons name="folder-open" size={18} color="#FFF" />
                                <Text style={styles.primaryActionText}>Open folders</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.secondaryAction} activeOpacity={0.85}>
                                <MaterialIcons name="file-upload" size={18} color="#FFF" />
                                <Text style={styles.secondaryActionText}>Upload</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{totalFolders}</Text>
                            <Text style={styles.statLabel}>Folders</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{totalFiles}</Text>
                            <Text style={styles.statLabel}>Files</Text>
                        </View>
                        <View style={styles.statCardAccent}>
                            <Text style={styles.statValueAccent}>98%</Text>
                            <Text style={styles.statLabelLight}>Synced</Text>
                        </View>
                    </View>

                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Folders</Text>
                        <Text style={styles.sectionMeta}>Organized spaces</Text>
                    </View>

                    {folders.length > 0 ? (
                        <View style={styles.listGroup}>
                            {folders.map((item) => (
                                <View key={item.id} style={styles.folderCard}>
                                    <View style={[styles.folderIconWrap, { backgroundColor: item.accent }]}>
                                        <MaterialIcons name="folder" size={20} color="#FFF" />
                                    </View>
                                    <View style={styles.cardBody}>
                                        <Text style={styles.itemTitle}>{item.name}</Text>
                                        <Text style={styles.itemSubtitle}>{item.path}</Text>
                                    </View>
                                    <MaterialIcons name="chevron-right" size={22} color="#A0A0B0" />
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIconWrap}>
                                <MaterialIcons name="folder-off" size={22} color="#FFF" />
                            </View>
                            <Text style={styles.emptyTitle}>No folders yet</Text>
                            <Text style={styles.emptyText}>Create a folder to start organizing your files.</Text>
                        </View>
                    )}

                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent uploads</Text>
                        <Text style={styles.sectionMeta}>Latest activity</Text>
                    </View>

                    {files.length > 0 ? (
                        <View style={styles.listGroup}>
                            {files.map((item) => (
                                <View key={item.id} style={styles.fileCard}>
                                    <View style={[styles.fileIconWrap, { backgroundColor: item.accent }]}>
                                        <MaterialIcons name={item.icon as any} size={20} color="#FFF" />
                                    </View>
                                    <View style={styles.cardBody}>
                                        <Text style={styles.itemTitle}>{item.name}</Text>
                                        <Text style={styles.itemSubtitle}>{item.path}</Text>
                                        {item.size ? <Text style={styles.metaText}>{item.size}</Text> : null}
                                    </View>
                                    <TouchableOpacity style={styles.fileMenuButton} activeOpacity={0.8}>
                                        <MaterialIcons name="more-vert" size={18} color="#FFF" />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIconWrap}>
                                <MaterialIcons name="upload-file" size={22} color="#FFF" />
                            </View>
                            <Text style={styles.emptyTitle}>No files uploaded</Text>
                            <Text style={styles.emptyText}>Uploaded files will appear here in their standard path.</Text>
                        </View>
                    )}
                </ScrollView>
            )}
        </View>
    );
};

export default UploadedFilesAndFolders;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#1A1B2F',
    },
    content: {
        padding: 16,
        paddingBottom: 28,
        gap: 16,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#1A1B2F',
        padding: 24,
    },
    loadingRing: {
        width: 74,
        height: 74,
        borderRadius: 37,
        backgroundColor: '#262847',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#31345E',
    },
    loadingTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '800',
        marginTop: 6,
    },
    loadingText: {
        color: '#A0A0B0',
        fontSize: 14,
        textAlign: 'center',
    },
    heroCard: {
        backgroundColor: '#262847',
        borderRadius: 28,
        padding: 18,
        borderWidth: 1,
        borderColor: '#31345E',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.28,
        shadowRadius: 18,
        elevation: 10,
    },
    heroTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#1A1B2F',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
    },
    heroBadgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    heroPill: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: 'rgba(255, 0, 127, 0.16)',
        borderWidth: 1,
        borderColor: 'rgba(255, 0, 127, 0.45)',
    },
    heroPillText: {
        color: '#FF007F',
        fontSize: 12,
        fontWeight: '800',
    },
    heroTitle: {
        color: '#FFF',
        fontSize: 30,
        lineHeight: 36,
        fontWeight: '900',
        marginTop: 18,
    },
    heroSubtitle: {
        color: '#A0A0B0',
        fontSize: 14,
        lineHeight: 20,
        marginTop: 10,
    },
    heroActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 18,
    },
    primaryAction: {
        flex: 1,
        minHeight: 50,
        borderRadius: 16,
        backgroundColor: '#FF007F',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        shadowColor: '#FF007F',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.28,
        shadowRadius: 10,
        elevation: 6,
    },
    primaryActionText: {
        color: '#FFF',
        fontWeight: '800',
        fontSize: 14,
    },
    secondaryAction: {
        width: 118,
        minHeight: 50,
        borderRadius: 16,
        backgroundColor: '#1A1B2F',
        borderWidth: 1,
        borderColor: '#31345E',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    secondaryActionText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 14,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#262847',
        borderRadius: 20,
        paddingVertical: 16,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: '#31345E',
    },
    statCardAccent: {
        flex: 1,
        backgroundColor: '#6C63FF',
        borderRadius: 20,
        paddingVertical: 16,
        paddingHorizontal: 14,
        shadowColor: '#6C63FF',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.26,
        shadowRadius: 10,
        elevation: 6,
    },
    statValue: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
    },
    statLabel: {
        color: '#A0A0B0',
        fontSize: 12,
        marginTop: 4,
    },
    statValueAccent: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
    },
    statLabelLight: {
        color: 'rgba(255,255,255,0.78)',
        fontSize: 12,
        marginTop: 4,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingHorizontal: 2,
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFF',
    },
    sectionMeta: {
        color: '#A0A0B0',
        fontSize: 12,
    },
    listGroup: {
        gap: 12,
    },
    folderCard: {
        backgroundColor: '#262847',
        borderRadius: 20,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#31345E',
        gap: 12,
    },
    fileCard: {
        backgroundColor: '#262847',
        borderRadius: 20,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#31345E',
        gap: 12,
    },
    folderIconWrap: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fileIconWrap: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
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
    cardBody: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
    },
    itemSubtitle: {
        fontSize: 13,
        color: '#A0A0B0',
        marginTop: 4,
    },
    metaText: {
        fontSize: 12,
        color: '#FF007F',
        marginTop: 6,
        fontWeight: '700',
    },
    emptyState: {
        backgroundColor: '#262847',
        borderRadius: 20,
        padding: 18,
        marginTop: 2,
        borderWidth: 1,
        borderColor: '#31345E',
        alignItems: 'center',
        gap: 8,
    },
    emptyIconWrap: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#6C63FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFF',
    },
    emptyText: {
        fontSize: 13,
        color: '#A0A0B0',
        textAlign: 'center',
    },
});