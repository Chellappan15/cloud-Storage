import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    Platform,
    View,
    StyleSheet,
    Text,
    ScrollView,
    TouchableOpacity,
    Modal,
    Button
} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import { router } from 'expo-router';
import ToastManager, { Toast } from 'toastify-react-native';
import {PickFile, SelectedFileDetails} from '../../utils/FilePicker';
import { UserFilesDetails, UserFolderDetails } from '../../types/types';
import { FetchFilesAndFolder, FileUpload, FileDelete, GetDownloadURL } from '../../apiservices/api-services';
import { toastConfig } from '../../utils/ui/CustomToast';
import FileMenu from '../../utils/ui/Menu';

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

const UploadedFilesAndFoldersScreen = () => {
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);

    // Fetch files details
    const [userFiles, setUserFiles] = useState<UserFilesDetails[]>([]);
    const [userFolders, setUserFolders] = useState<UserFolderDetails[]>([]);
    const [refetch, setRefetch] = useState<number>(0);
    
    // File upload
    const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
    const [uploadError, setUploadError] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [asset, setAsset] = useState<SelectedFileDetails | null>(null);

    useEffect(() => {
        let active = true;
        setLoading(true);
        void FetchFilesAndFolder().then(({ status, message, data }) => {
            if (!active) return;

            if (status) {
                setLoadError(null);
                setUserFiles(data?.files ?? []);
                setUserFolders(data?.folders ?? []);
            } else {
                setLoadError(message);
            }
            setLoading(false);
        });
        return () => { active = false; };
    }, [refetch]);

    const UploadFile = async(asset: SelectedFileDetails) => {
        const formData = new FormData();
        formData.append("file", asset.webFile ?? ({
            uri: asset?.uri ?? "",
            name: asset?.name ?? "",
            type: asset?.type || "application/octet-stream",
        } as unknown as Blob));

        const result = await FileUpload(formData);
        if (result?.success) {
            setUploadStatus("success");
            setRefetch((prev) => prev + 1);
        } else {
            setUploadError(result?.message ?? "Could not upload the file");
            setUploadStatus("error");
        }
    }

    const DownloadFile = async (id: number) => {
        try {
            const { url, message } = await GetDownloadURL(id);
            if (!url) {
                throw new Error(message);
            }
            if (Platform.OS === "web") {
                window.location.assign(url);
            } else {
                await Linking.openURL(url);
            }
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Download failed",
                text2: error instanceof Error ? error.message : "Could not open the download link",
                position: "top",
            });
        }
    };

    const DeleteFile = async(id: number) => {
        const {status, message} = await FileDelete(id);
        if (status) {
            Toast.show({
                type: "success",
                text1: "File Deleted",
                text2: "Your file has been deleted successfully.",
                position: "top",
            });
        } else {
            Toast.show({
                type: "error",
                text1: "Delete failed",
                text2: message,
                position: "top",
            });
        }
        setRefetch((prev) => prev + 1);
    }

    return (
        <>
            <View style={styles.screen}>
                {loading ? (
                    <View style={styles.centerContent}>
                        <View style={styles.loadingRing}>
                            <ActivityIndicator size="large" color="#6C63FF" />
                        </View>
                        <Text style={styles.loadingTitle}>Syncing your cloud</Text>
                        <Text style={styles.loadingText}>Preparing folders and recent uploads.</Text>
                    </View>
                ) : loadError ? (
                    <View style={styles.centerContent}>
                        <Text style={styles.loadingTitle}>Could not load your files</Text>
                        <Text style={styles.loadingText}>{loadError}</Text>
                        <Button title="Retry" onPress={() => setRefetch((prev) => prev + 1)} />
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
                                <TouchableOpacity style={styles.secondaryAction} activeOpacity={0.85} onPress={() => setModalVisible(true)}>
                                    <MaterialIcons name="file-upload" size={18} color="#FFF" />
                                    <Text style={styles.secondaryActionText}>Upload</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.statsRow}>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{userFolders.length}</Text>
                                <Text style={styles.statLabel}>Folders</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{userFiles.length}</Text>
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

                        {userFolders.length > 0 ? (
                            <View style={styles.listGroup}>
                                {userFolders.map((item) => (
                                    <TouchableOpacity activeOpacity={0.6} onPress={() => {
                                        router.navigate({
                                            "pathname": "/(tabs)/[folderView]",
                                            "params": { folderView: item.folderName }
                                        })
                                    }} key={item.id}>
                                        <View key={item.id} style={styles.folderCard}>
                                            <View style={[styles.folderIconWrap, { backgroundColor: "purple" }]}>
                                                <MaterialIcons name="folder" size={20} color="#FFF" />
                                            </View>
                                            <View style={styles.cardBody}>
                                                <Text style={styles.itemTitle}>{item.folderName}</Text>
                                                <Text style={styles.itemSubtitle}>/{item.folderName}</Text>
                                            </View>
                                            <MaterialIcons name="chevron-right" size={22} color="#A0A0B0" />
                                        </View>
                                    </TouchableOpacity>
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

                        {userFiles.length > 0 ? (
                            <View style={styles.listGroup}>
                                {userFiles.map((item) => (
                                    <View key={item.id} style={styles.fileCard}>
                                        <View style={[styles.fileIconWrap, { backgroundColor: '#6C63FF' }]}>
                                            <MaterialIcons
                                                name={
                                                    item.file_type === 'pdf'
                                                        ? 'picture-as-pdf'
                                                        : item.file_type === 'png'
                                                            ? 'image'
                                                            : 'description'
                                                }
                                                size={20}
                                                color="#FFF"
                                            />
                                        </View>
                                        <View style={styles.cardBody}>
                                            <Text style={styles.itemTitle}>{item.file_name}</Text>
                                            <Text style={styles.itemSubtitle}>{item.file_location}</Text>
                                            {item.file_size ? <Text style={styles.metaText}>{item.file_size} MB</Text> : null}
                                        </View>
                                        <FileMenu fileId={item.id} onDownload={DownloadFile} onDelete={DeleteFile} />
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
            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>

                        {uploadStatus === "idle" && (
                            <>
                                <Text style={styles.modalTitle}>Upload Files</Text>

                                {asset && (
                                    <View style={styles.fileInfo}>
                                        <Text style={styles.fileName}>
                                            📄 {asset.name}
                                        </Text>
                                        <Text style={styles.fileDetails}>
                                            Type: {asset.type}
                                        </Text>
                                        <Text style={styles.fileDetails}>
                                            Size: {asset.size
                                                ? `${(asset.size / 1024).toFixed(2)} KB`
                                                : "Unknown"}
                                        </Text>
                                    </View>
                                )}

                                <TouchableOpacity
                                    style={styles.uploadButton}
                                    onPress={() => {
                                        void PickFile().then((result) => {
                                            if (result) {
                                                setAsset(result);
                                            }
                                        });
                                    }}
                                >
                                    <Text style={styles.uploadButtonText}>
                                        Choose File
                                    </Text>
                                </TouchableOpacity>

                                {asset && (
                                    <TouchableOpacity
                                        style={[styles.uploadButton, { marginTop: 10 }]}
                                        onPress={() => {
                                                setUploadStatus("uploading");
                                                // Upload API call
                                                UploadFile(asset);
                                        }}
                                    >
                                        <Text style={styles.uploadButtonText}>
                                            Submit
                                        </Text>
                                    </TouchableOpacity>
                                )}

                                <TouchableOpacity
                                    style={[styles.closeButton, { marginTop: 10 }]}
                                    onPress={() => setModalVisible(false)}
                                >
                                    <Text style={styles.uploadButtonText}>Close</Text>
                                </TouchableOpacity>
                            </>
                        )}

                        {uploadStatus === "uploading" && (
                            <>
                                <ActivityIndicator size="large" color="#007AFF" />
                                <Text style={{ marginTop: 15, fontSize: 16 }}>
                                    Uploading...
                                </Text>
                            </>
                        )}

                        {uploadStatus === "success" && (
                            <>
                                <Text style={{ fontSize: 48 }}>✅</Text>
                                <Text style={{ marginTop: 15, fontSize: 18 }}>
                                    Upload Successful
                                </Text>

                                <TouchableOpacity
                                    style={[styles.uploadButton, { marginTop: 20 }]}
                                    onPress={() => {
                                        setUploadStatus("idle");
                                        setAsset(null);
                                        setModalVisible(false);
                                    }}
                                >
                                    <Text style={styles.uploadButtonText}>Done</Text>
                                </TouchableOpacity>
                            </>
                        )}

                        {uploadStatus === "error" && (
                            <>
                                <Text style={{ fontSize: 48 }}>❌</Text>
                                <Text style={{ marginTop: 15, fontSize: 18 }}>
                                    Upload Failed
                                </Text>
                                <Text style={styles.fileDetails}>{uploadError}</Text>

                                <TouchableOpacity
                                    style={[styles.uploadButton, { marginTop: 20 }]}
                                    onPress={() => setUploadStatus("idle")}
                                >
                                    <Text style={styles.uploadButtonText}>Try Again</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.uploadButton, { marginTop: 10, backgroundColor: "#ff1919" }]}
                                    onPress={() => {
                                        setUploadStatus("idle");
                                        setAsset(null);
                                    }}
                                >
                                    <Text style={styles.uploadButtonText}>Close</Text>
                                </TouchableOpacity>
                            </>
                        )}

                    </View>
                </View>
            </Modal>
            <ToastManager config={toastConfig} />
        </>
    );
};

export default UploadedFilesAndFoldersScreen;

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
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalContainer: {
        width: "85%",
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 20,
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 20,
    },
    fileInfo: {
        width: "100%",
        backgroundColor: "#F3F4F6",
        padding: 12,
        borderRadius: 8,
        marginVertical: 16,
    },
    fileName: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 6,
        color: "#111827",
    },
    fileDetails: {
        fontSize: 14,
        color: "#6B7280",
        marginTop: 2,
    },
    uploadButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginTop: 20,
        width: "100%",
        alignItems: "center",
    },
    closeButton: {
        backgroundColor: "#EF4444",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginTop: 12,
        width: "100%",
        alignItems: "center",
    },
    uploadButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
